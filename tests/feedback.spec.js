import {test,expect,driver,seed,chapterOne,eyes,fromOutside} from './helpers.js'
import {solutions as S} from '../games/bellweather/puzzles.js'
import {J} from '../games/bellweather/chapters.js'

// What the game does back: things you mend stay mended, rewards come to hand, doors show the
// way, help comes one step at a time, and Mica keeps you company.
const order=[...chapterOne,'register','dial',...J.ids]
const before=id=>Object.fromEntries(order.slice(0,order.indexOf(id)).map(k=>[k,true]))
const after=id=>({...before(id),[id]:true})
const seen=Object.fromEntries(J.rooms.map((_,i)=>[i+9,true]))
async function begin(page,baseURL,info,state){
  const g=driver(page,info)
  await seed(page,{dusk:state.room>7,seen,...state})
  await page.goto(baseURL);await g.idle()
  return g
}
const mended=page=>page.evaluate(()=>window.bellweather.mended())
const reward=page=>page.locator('#note .prize')

test('what you find says where it fits, and stays in the bag',async({page,baseURL},info)=>{
  const g=await begin(page,baseURL,info,{room:1,done:before('photos')})
  await expect(page.locator('#bag')).toBeHidden()
  await g.open('Family album');await g.tiles(...S.photos)
  await expect(reward(page)).toContainText('Reel')
  await expect(reward(page)).toContainText('Fits the projector in the attic')
  await expect(page.locator('.slot').first()).toHaveAttribute('aria-label','Reel')
})

test('what a repair gave stays on the paper until it is put away',async({page,baseURL},info)=>{
  const g=await begin(page,baseURL,info,{room:3,done:before('pipes')})
  await g.open('Sink');await g.tiles(...S.pipeTurns.flatMap((n,i)=>Array(n).fill(i)),...S.valves.map(n=>15+n))
  // The room comes back into view with the paper still beside it, clear of the turn buttons.
  await g.out()
  await expect(reward(page)).toContainText('Winder');await expect(g.note.locator('.why')).toBeVisible()
  if(!eyes){
    const paper=await g.note.boundingBox(),turn=await g.button('Rotate right').boundingBox()
    expect(paper.x+paper.width<=turn.x||paper.y+paper.height<=turn.y,'the turn buttons stay clear').toBe(true)
  }
  // A tap on nothing in particular puts it away. Pip's own eyes have the floor for that.
  const beside=eyes?await page.evaluate(()=>{
    const free=(x,y)=>document.elementFromPoint(x,y)?.id==='world'&&!window.bellweather.means(x,y)&&!window.bellweather.pokes(x,y)
    for(let y=innerHeight-20;y>100;y-=20)for(let x=20;x<innerWidth-20;x+=20)if(free(x,y)&&free(x+8,y)&&free(x-8,y))return [x,y]
  }):g.mobile?[20,330]:[60,700]
  await g.at(...beside)
  await expect(g.note).toBeHidden()
})

test('the film plays on the wall, where it can be read',async({page,baseURL},info)=>{
  const g=await begin(page,baseURL,info,{room:6,done:before('film'),items:['Reel','Bulb','Belt']})
  await g.open('Projector');await g.hit('Reel','Bulb','Belt','tile7',...S.film.map(n=>'tile'+n),'tile6')
  await g.out()
  expect((await g.where()).focus).toBe('film')
  await expect(reward(page)).toContainText('The workshop is open')
})

test('the town goes dark between dusk and dawn',async({page,baseURL},info)=>{
  const g=await begin(page,baseURL,info,{room:7,done:before('final')})
  await g.open('Model town');await g.tiles(...S.dusk)
  await expect(g.status()).toContainText('That is dusk')
  expect(await g.save()).toMatchObject({dusk:true,pieces:{final:Array(9).fill(0)}})
  await g.tiles(...S.dawn)
  await expect(page.locator('dialog h2')).toHaveText('The missing day')
})

test('a part is carried out of the bag to the thing it fits',async({page,baseURL},info)=>{
  const g=await begin(page,baseURL,info,{room:4,done:before('light'),items:['Reel','Prism']})
  const carry=async(item,name)=>{
    const to=await page.evaluate(n=>window.bellweather.find(n),name);expect(to,name+' is in sight').not.toBeNull()
    await page.evaluate(([item,x,y,touch])=>{
      const slot=document.querySelector('.slot[aria-label='+item+']'),r=slot.getBoundingClientRect(),type=touch?'touch':'mouse';slot.setPointerCapture=()=>{}
      const fire=(name,x,y)=>slot.dispatchEvent(new PointerEvent(name,{pointerId:7,pointerType:type,bubbles:true,clientX:x,clientY:y}))
      fire('pointerdown',r.x+20,r.y+20);fire('pointermove',(x+r.x)/2,(y+r.y)/2);fire('pointermove',x,y)
      // Under a finger the part floats a little above it, so it can be seen.
      fire('pointerup',x,y+(touch?44:0));slot.click()
    },[item,to.x,to.y,g.mobile])
    await g.idle()
  }
  await g.turnTo('Mirror');await carry('Reel','Mirror')
  await expect(g.status()).toContainText('Fits the projector in the attic')
  expect((await g.where()).view).toBe('')
  await carry('Prism','Mirror')
  expect((await g.where()).view).toBe('light')
  expect((await g.save()).fitted).toEqual({Prism:true})
  // It is in the mirror now, so it is no longer in the bag.
  await expect(page.locator('.slot[aria-label=Prism]')).toHaveCount(0)
  await expect(page.locator('dialog')).toBeHidden()
})

test('the part a puzzle waits for is picked out in the bag',async({page,baseURL},info)=>{
  const g=await begin(page,baseURL,info,{room:6,done:before('film'),items:['Reel','Bulb','Belt']})
  await expect(page.locator('.slot.wanted')).toHaveCount(0)
  await g.open('Projector')
  await expect(page.locator('.slot.wanted')).toHaveCount(3)
  await g.click(page.locator('.slot[aria-label=Bulb]'))
  await expect(page.locator('.slot.wanted')).toHaveCount(2)
  expect((await g.save()).fitted).toEqual({Bulb:true})
})

// [room, puzzle, what is there for good once it is solved]
const repairs=[[1,'photos',{'picture light':4}],[3,'pipes',{water:1,steam:6}],[5,'music',{finch:1}],[11,'levers',{signal:1}]]
for(const [room,id,shows] of repairs)test('mended for good: '+id,async({page,baseURL},info)=>{
  const g=await begin(page,baseURL,info,{room,done:after(id)})
  // Some of it hangs on the walls behind you.
  const allRound=async()=>{const front=await mended(page);await g.press('Rotate right');await g.press('Rotate right');return {...await mended(page),...front}}
  expect(await allRound()).toMatchObject(shows)
  await page.evaluate(done=>localStorage.setItem('bellweather-1',JSON.stringify({...JSON.parse(localStorage.getItem('bellweather-1')),done})),before(id))
  await page.reload();await g.idle()
  const was=await allRound();for(const k of Object.keys(shows))expect(was[k],k+' before').toBeUndefined()
})

test('the house lights a window for every repair',async({page,baseURL},info)=>{
  const g=await begin(page,baseURL,info,{room:0,done:{}})
  const windows=async()=>(await mended(page)).window||0
  expect(await windows()).toBe(0)
  for(const [n,id] of ['photos','pipes','music','train','light','drawers','film','final'].entries()){
    await page.evaluate(done=>localStorage.setItem('bellweather-1',JSON.stringify({...JSON.parse(localStorage.getItem('bellweather-1')),done})),after(id))
    await page.reload();await g.idle()
    expect(await windows(),'after '+id).toBe(n+1)
  }
})

test('the pile in the post office goes down as the town gets its letters',async({page,baseURL},info)=>{
  const g=await begin(page,baseURL,info,{room:13,done:{}})
  const pile='Seven years of letters',inSight=()=>page.evaluate(n=>!!window.bellweather.find(n),pile)
  for(const [id,sky,words] of [['shadow','morning','leans a little further'],['drum','evening','You can see the door again'],['calendar','night','You can see the door again'],['','morning','']]){
    const done=id?before(id):{...before('calendar'),calendar:true}
    await page.evaluate(done=>localStorage.setItem('bellweather-1',JSON.stringify({...JSON.parse(localStorage.getItem('bellweather-1')),room:13,done})),done)
    await page.reload();await g.idle()
    await expect(page.locator('body'),'the sky before '+(id||'nothing')).toHaveClass(new RegExp('\\b'+sky+'\\b'))
    if(words){await g.press(pile);await expect(g.status()).toContainText(words)}
    else for(let side=0;side<4;side++){expect(await inSight(),'every letter is gone').toBe(false);await g.press('Rotate right')}
    // The front door opens onto the lane.
    await g.press('Front garden');await expect(page.locator('h1')).toHaveText('Bellweather')
  }
})

test('help comes one step at a time, and waits where it was',async({page,baseURL},info)=>{
  const g=await begin(page,baseURL,info,{room:3,done:before('music'),items:['Winder']})
  const steps=()=>g.note.locator('.help li')
  await g.press('Hint')
  await expect(steps()).toHaveCount(1)
  await expect(steps().first()).toContainText('Wind the music box')
  expect((await g.save()).hints||0,'being told what to do is not a hint').toBe(0)
  await g.press('Where is that?')
  await expect(steps().last()).toContainText('Check the stove first')
  await g.press('Give me a clue')
  await expect(steps()).toHaveCount(3)
  // In front of the puzzle, what and where are plain. The clue is the first thing there.
  await g.press('Close');await g.press('Bedroom');await g.open('Music box')
  await expect(steps()).toHaveCount(1)
  await g.press('Hint');await expect(steps()).toHaveCount(2)
  // The lamp never gives the answer by itself.
  await g.press('Hint');await expect(steps()).toHaveCount(2)
  await g.press('Show the answer')
  await expect(steps().last()).toContainText('4, 4, 1, 3, 2, 2')
  await page.reload();await g.idle();await g.open('Music box')
  await expect(steps()).toHaveCount(3)
})

test('the newest step of a long hint is the one in sight',async({page,baseURL},info)=>{
  const g=await begin(page,baseURL,info,{room:18,done:before('lanterns')})
  await g.open('Lanterns')
  for(const ask of ['Hint','Hint','Show the answer']){
    await g.press(ask)
    const [step,top,bottom]=await g.note.evaluate(n=>{const box=n.getBoundingClientRect();return [n.querySelector('.help li:last-child').getBoundingClientRect().top,box.top,box.bottom]})
    expect(step,ask+' shows the step it adds').toBeGreaterThanOrEqual(top-1)
    expect(step,ask+' shows the step it adds').toBeLessThan(bottom-40)
  }
})

test('a solved puzzle says how it worked',async({page,baseURL},info)=>{
  const g=await begin(page,baseURL,info,{room:1,done:after('photos')})
  await g.press('Family album')
  await expect(g.note.locator('.why')).toContainText('Wing hangs second')
  // Its name and its words are there once each.
  const lines=(await g.note.innerText()).split('\n').map(l=>l.trim()).filter(Boolean)
  expect(new Set(lines).size).toBe(lines.length)
})

test('the tower bells ring the name again when they are touched',async({page,baseURL},info)=>{
  await page.addInitScript(()=>{
    const {start}=OscillatorNode.prototype;window.notes=0
    OscillatorNode.prototype.start=function(...args){window.notes++;return start.apply(this,args)}
  })
  const g=await begin(page,baseURL,info,{room:8,done:after('register')})
  await g.sound()
  const was=await page.evaluate(()=>window.notes)
  await g.press('Tower bells')
  // Four bells, three notes each.
  await expect.poll(async()=>await page.evaluate(()=>window.notes)-was).toBeGreaterThanOrEqual(12)
  await expect(g.note.locator('.why')).toBeVisible()
})

test('the turn button marks a room with a side not seen yet',async({page,baseURL},info)=>{
  test.skip(...fromOutside)
  const g=await begin(page,baseURL,info,{room:3,done:before('music')})
  const unseen=()=>page.evaluate(()=>window.bellweather.unseen())
  expect(await unseen()).toBe(true)
  for(let i=0;i<3;i++)await g.press('Rotate right')
  expect(await unseen()).toBe(false)
  // It is remembered for each room.
  await page.reload();await g.idle();expect(await unseen()).toBe(false)
})

test('doors open as you walk, and a locked one stays shut',async({page,baseURL},info)=>{
  await page.emulateMedia({reducedMotion:'no-preference'})
  const g=driver(page,info)
  await seed(page,{room:1,done:before('pipes')})
  await page.goto(baseURL);await g.idle()
  const go=async name=>{let p=null;await g.turnTo(name);await expect.poll(async()=>(p=await page.evaluate(n=>window.bellweather.find(n),name))).not.toBeNull();await g.at(p.x,p.y)}
  await go('Living room')
  await expect(page.locator('h1')).toHaveText('Living room')
  // Coming in, the room settles at its usual angle.
  await expect.poll(()=>page.evaluate(()=>window.bellweather.idle()),{timeout:9000}).toBe(true)
  await page.evaluate(()=>localStorage.setItem('bellweather-1',JSON.stringify({...JSON.parse(localStorage.getItem('bellweather-1')),room:4})))
  await page.emulateMedia({reducedMotion:'reduce'});await page.reload();await g.idle()
  await g.press('Workshop')
  await expect(g.status()).toContainText('Locked')
  expect((await g.where()).room).toBe(4)
})

test('Mica comes along, and has a word for whatever is next',async({page,baseURL},info)=>{
  test.skip(info.project.name!=='laptop','the words are the same on every screen')
  const g=await begin(page,baseURL,info,{room:1,done:before('photos')}),said=new Set
  for(const [room,id] of [[1,'photos'],[2,'train'],[3,'pipes'],[4,'light'],[5,'music'],[6,'film'],[7,'final'],[8,'register'],[9,'ticket'],[10,'seats'],[11,'levers'],[12,'weights']]){
    await page.evaluate(([room,done])=>localStorage.setItem('bellweather-1',JSON.stringify({...JSON.parse(localStorage.getItem('bellweather-1')),room,done})),[room,before(id)])
    await page.reload();await g.idle()
    const words=await g.hear(()=>g.press('Mica'))
    expect(words,'in room '+room).toBeTruthy();said.add(words)
    expect((await g.where()).focus,'the camera stays put in room '+room).toBe('')
  }
  expect(said.size).toBe(12)
})
