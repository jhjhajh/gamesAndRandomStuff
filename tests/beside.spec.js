import {test,expect,driver,seed,eyes} from './helpers.js'
import {puzzles,story} from './answers.js'
import {J,FIRST} from '../games/bellweather/chapters.js'

// Whatever was opened is put away by a tap beside it, so that nobody has to reach for the button in the corner.
// A near miss is not beside it: the gaps between the parts of a puzzle belong to the puzzle.
const upTo=id=>Object.fromEntries(story.slice(0,story.indexOf(id)).map(k=>[k,true]))
const everySeen=Object.fromEntries(J.rooms.map((_,i)=>[i+FIRST,true]))

// A point with the same all round it: beside what is being looked at, or on it where nothing answers.
// A phone hands a tap right beside a button to the button, so it keeps a finger's width away from those.
const spot=(page,g,beside)=>page.evaluate(([beside,touch])=>{
  const hook=window.bellweather,step=touch?14:26
  const bare=(x,y)=>[-18,0,18].every(i=>[-18,0,18].every(j=>[undefined,'world'].includes(document.elementFromPoint(x+i,y+j)?.id))),is=(x,y)=>hook.beside(x,y)===beside&&!hook.means(x,y,touch)
  for(let y=10;y<innerHeight-10;y+=step)for(let x=10;x<innerWidth-10;x+=step)if(bare(x,y)&&[[0,0],[6,0],[-6,0],[0,6],[0,-6]].every(([i,j])=>is(x+i,y+j)))return [x,y]
},[beside,!!g.mobile])
// Right after something has opened, a tap beside it could be the second half of a double tap.
const settled=page=>page.waitForFunction(()=>!window.bellweather.calm())
// Two taps in one place, as fast as they come.
const twice=async(page,g,x,y)=>{if(g.mobile){await page.touchscreen.tap(x,y);await page.touchscreen.tap(x,y)}else await page.mouse.dblclick(x,y);await g.idle()}
const away=async(page,g,what)=>{
  const at=await spot(page,g,true)
  // The drum fills a whole phone together with its paper. For that there is the button.
  if(!at){expect(what+(g.mobile?' on a phone':''),'there is room beside it').toBe('drum on a phone');return g.press('Back')}
  await settled(page);await g.at(...at);await g.idle()
  expect(await g.where(),what+' is put away').toMatchObject({view:'',focus:''});await expect(g.note).toBeHidden()
}

// The first of these that stays in sight. In the mill the teeth of the turning gears pass in front of the chalk board.
const steady=(page,clues)=>page.evaluate(clues=>new Promise(done=>{
  let left=clues,n=0;const look=()=>{left=left.filter(c=>window.bellweather.means(c.x,c.y,matchMedia('(pointer:coarse)').matches)===c.is);if(++n<40&&left.length)setTimeout(look,50);else done(left[0])};look()
}),clues)

const parts={'Chapter I':story.slice(0,story.indexOf('light')),'Chapter I, upstairs':story.slice(story.indexOf('light'),story.indexOf('ticket'))}
for(const c of J.chapters)parts[c.name]=c.list
for(const [name,ids] of Object.entries(parts))test('a tap beside a puzzle or a clue puts it away · '+name,async({page,baseURL},info)=>{
  const g=driver(page,info)
  await page.goto(baseURL)
  for(const id of ids.filter(id=>id!=='enter')){
    const [title,room]=puzzles[id]||['Postbox',0]
    await page.evaluate(s=>localStorage.setItem('bellweather-1',s),JSON.stringify({room,done:upTo(id),seen:everySeen,pieces:{thursday:true},items:[],notes:{},physical:true,v8:true,linked:true,fitted:{},started:true,turned:true,dusk:id!=='final'}))
    await page.reload();await g.idle()
    await g.open(title);expect((await g.where()).view).toBe(id)
    // A near miss of something that moves is not one any more a moment later, so that is only tried while all is at rest.
    const {pieces}=await g.save(),gap=!process.env.MOTION&&await spot(page,g,false)
    if(gap){
      await settled(page);await g.at(...gap);await g.idle()
      expect((await g.where()).view,id+' stays open').toBe(id);expect((await g.save()).pieces).toEqual(pieces)
    }
    await away(page,g,id)
    // Then something to read, if there is any in sight from here. With full motion Mica hops about on the lawn, and on a
    // slow machine is somewhere else again by the time of the tap.
    const clues=(await page.evaluate(t=>window.bellweather.reach(t),!!g.mobile)).filter(p=>p.acts&&!(p.is==='bird'&&process.env.MOTION)&&!p.says&&p.leads===undefined&&p.clean&&p.is!==id&&!(p.is in puzzles)),clue=process.env.MOTION?await steady(page,clues):clues[0]
    if(!clue)continue
    await g.at(clue.x,clue.y);await g.idle();expect((await g.where()).focus).toBe(clue.is)
    await away(page,g,clue.is)
  }
})

test('a wall and the sky are both beside a close-up, and the second half of a double tap is not',async({page,baseURL},info)=>{
  const g=driver(page,info)
  await seed(page,{room:0,done:{}})
  await page.goto(baseURL);await g.idle()
  for(const solid of [true,false]){
    await g.press('House sign');expect((await g.where()).focus).toBe('address')
    const at=await page.evaluate(([solid,touch])=>{
      const {means,beside,solid:hits}=window.bellweather
      for(let y=80;y<innerHeight-60;y+=12)for(let x=14;x<innerWidth-14;x+=12)if([[0,0],[10,0],[-10,0],[0,10],[0,-10]].every(([i,j])=>document.elementFromPoint(x+i,y+j)?.id==='world'&&hits(x+i,y+j)===solid&&beside(x+i,y+j)&&!means(x+i,y+j,touch)))return [x,y]
    },[solid,!!g.mobile])
    expect(at,solid?'bare wall':'sky').toBeTruthy()
    // As fast as a finger can, before the picture has come to rest.
    await page.evaluate(([x,y,pointerType])=>{
      const hook=window.bellweather,canvas=document.querySelector('canvas');canvas.setPointerCapture=()=>{}
      hook.approach('address');for(const type of ['pointerdown','pointerup'])canvas.dispatchEvent(new PointerEvent(type,{pointerId:1,pointerType,isPrimary:true,bubbles:true,clientX:x,clientY:y}))
    },[...at,g.mobile?'touch':'mouse'])
    await g.idle();expect((await g.where()).focus).toBe('address')
    await settled(page);await g.at(...at);await g.idle()
    expect(await g.where()).toMatchObject({view:'',focus:''});await expect(g.note).toBeHidden()
  }
})

test('a solved puzzle still says what it gave when the next tap lands beside it',async({page,baseURL},info)=>{
  const g=driver(page,info),[title,room,taps]=puzzles.photos
  await seed(page,{room,done:upTo('photos')})
  await page.goto(baseURL);await g.idle()
  await g.press(title);const at=await spot(page,g,true);await g.hit(...taps.slice(0,-1))
  const last=await page.evaluate(k=>window.bellweather.locate(k),taps.at(-1))
  await g.at(last.x,last.y);await g.at(...at)
  await expect.poll(async()=>(await g.save()).done.photos).toBe(true)
  await expect.poll(async()=>(await g.where()).view).toBe('');await g.idle()
  await expect(g.note).toContainText('Reel')
  // The paper that is left in the room goes the same way.
  await g.at(...await page.evaluate(touch=>{
    for(let y=120;y<innerHeight-90;y+=12)for(let x=14;x<innerWidth-14;x+=12)if(document.elementFromPoint(x,y)?.id==='world'&&!window.bellweather.means(x,y,touch)&&!window.bellweather.pokes(x,y))return [x,y]
  },!!g.mobile));await expect(g.note).toBeHidden()
})

test('a tap beside a page puts it away, and one on its margin does not',async({page,baseURL},info)=>{
  const g=driver(page,info),dlg=page.getByRole('dialog')
  await seed(page,{room:1,done:upTo('music')})
  await page.goto(baseURL);await g.idle()
  const fresh=()=>page.waitForFunction(()=>!document.querySelector('dialog[data-new]'))
  for(const way of [['Menu'],['Menu','Controls'],['Menu','Start again'],['Clue book'],[/^Tools carried/],['Entrance hall']]){
    for(const name of way)if(name==='Entrance hall')await page.locator('#here')[g.mobile?'tap':'click']();else await g.press(name)
    await expect(dlg).toBeVisible();await fresh()
    const {x,y,width,height}=await dlg.boundingBox()
    await g.at(x+7,y+7);await expect(dlg,way.join()).toBeVisible()
    if(!g.mobile){await page.mouse.move(x+width/2,y+12);await page.mouse.down();await page.mouse.move(x/2,y+height/2,{steps:4});await page.mouse.up();await expect(dlg,'marking words').toBeVisible()}
    await g.at(x/2,y+height/2);await expect(dlg,way.join()).toBeHidden()
  }
  expect(Object.keys((await g.save()).done)).toEqual(Object.keys(upTo('music')))
  // Two quick taps on the button leave the menu open.
  const {x,y,width,height}=await page.getByRole('button',{name:'Menu',exact:true}).boundingBox()
  await twice(page,g,x+width/2,y+height/2);await expect(dlg).toBeVisible()
})

test('a double tap puts away one thing and does nothing to what lies behind it',async({page,baseURL},info)=>{
  const g=driver(page,info),dlg=page.getByRole('dialog'),[title,room]=puzzles.photos
  const pip=()=>page.evaluate(()=>window.bellweather.pip.at.toArray().map(v=>v.toFixed(2)).join())
  await seed(page,{room,done:upTo('photos')})
  await page.goto(baseURL);await g.idle()
  await g.press(title);const at=await spot(page,g,true);await settled(page)
  // First a page over the puzzle, then the puzzle itself, and then the button for stepping back.
  await g.press('Clue book');await page.waitForFunction(()=>!document.querySelector('dialog[data-new]'))
  const {x,y,height}=await dlg.boundingBox();await twice(page,g,x/2,y+height/2)
  await expect(dlg).toBeHidden();expect((await g.where()).view).toBe('photos')
  const stood=await pip();await page.waitForFunction(([x,y])=>!window.bellweather.echo(x,y),at);await twice(page,g,...at)
  expect(await g.where()).toMatchObject({room,view:'',focus:''});expect(await pip()).toBe(stood)
  await g.press(title);const b=await page.getByRole('button',{name:'Back',exact:true}).boundingBox();await twice(page,g,b.x+b.width/2,b.y+b.height/2)
  expect(await g.where()).toMatchObject({room,view:'',focus:''});await expect(dlg).toBeHidden();expect(await pip()).toBe(stood)
})

test('a button that has only just come back keeps its taps off the scene',async({page,baseURL},info)=>{
  const g=driver(page,info);await seed(page,{room:1,done:upTo('photos')})
  await page.goto(baseURL);await g.idle();await g.press('Family album')
  const over=now=>page.evaluate(now=>{if(now)document.querySelector('#back').click();return ['#here','#tracker'].map(id=>{const {x,y,width,height}=document.querySelector(id).getBoundingClientRect();return window.bellweather.echo(x+width/2,y+height/2)})},now)
  // Asked in the same moment as the button is pressed, because half a second later everything is as usual.
  expect(await over(true)).toEqual([true,true]);await g.idle();await expect.poll(()=>over(false)).toEqual([false,false])
})

test('a door that is locked says so to somebody who comes from a close-up as well',async({page,baseURL},info)=>{
  const g=driver(page,info);await seed(page,{room:0,done:upTo('photos'),seen:{0:true}})
  await page.goto(baseURL);await g.idle();await g.press('House sign');expect((await g.where()).focus).toBe('address')
  await page.evaluate(()=>window.bellweather.travel(13));await g.idle()
  await expect(g.status()).toContainText('leaning on the door from the inside');expect((await g.where()).focus).toBe('')
})

test('a door that is tapped from a close-up is walked to in plain view',async({page,baseURL},info)=>{
  const g=driver(page,info)
  await page.emulateMedia({reducedMotion:'no-preference'})
  await seed(page,{room:2,done:upTo('photos')})
  await page.goto(baseURL);await g.idle()
  await g.press('Armchair');await expect.poll(async()=>(await g.where()).focus).toBe('chair');await g.idle();await settled(page)
  const at=await page.evaluate(()=>window.bellweather.find('Entrance hall'));expect(at,'the door is in sight').toBeTruthy()
  // What is looked at is put away at once, and not only on the other side of the door.
  await page.evaluate(()=>{const seen=window.steps=[],look=()=>{const {room,focus}=window.bellweather.where();if(seen.at(-1)!==room+focus)seen.push(room+focus);if(room===2)requestAnimationFrame(look)};look()})
  await g.at(at.x,at.y);await expect(page.locator('h1')).toHaveText('Entrance hall',{timeout:60000});await g.idle()
  expect(await page.evaluate(()=>window.steps.map(String))).toEqual(eyes?['2chair','2','1']:['2chair','1'])
})
