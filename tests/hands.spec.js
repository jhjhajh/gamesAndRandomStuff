import {test,expect,driver,seed,chapterOne,eyes,fromOutside} from './helpers.js'
import {solutions as S,freshPieces} from '../games/bellweather/puzzles.js'
import {J} from '../games/bellweather/chapters.js'

// Playing with your hands: things are moved, turned and traced directly, everything that
// belongs to a piece answers for it, and what a clue says lies beside the thing it was found on.
const order=[...chapterOne,'register','dial',...J.ids]
const before=(id,more={})=>({...Object.fromEntries(order.slice(0,order.indexOf(id)).map(k=>[k,true])),...more})
async function open(page,baseURL,info,room,id,name,state={}){
  const g=driver(page,info)
  await seed(page,{room,done:before(id),dusk:room>7,...state})
  await page.goto(baseURL);await g.idle()
  await g.open(name)
  expect((await g.where()).view).toBe(id)
  return g
}
const pieces=async(g,id)=>(await g.save()).pieces[id]
const spot=(page,key)=>page.evaluate(k=>{const p=window.bellweather.locate(k);return [p.x,p.y]},key)

test('a passenger answers from hat to name plate, and so does the number above',async({page,baseURL},info)=>{
  const g=await open(page,baseURL,info,10,'seats','Passengers')
  const columns=await page.evaluate(()=>{
    const [,top,,bottom]=window.bellweather.frame()
    return Array.from({length:5},(_,i)=>{
      const {x}=window.bellweather.locate('tile'+i),hits=[]
      for(let y=Math.max(top,60);y<Math.min(bottom,innerHeight-1);y+=3)if(document.elementFromPoint(x,y)?.id==='world'){const k=window.bellweather.means(x,y);if(k)hits.push([x,y,k])}
      return hits
    })
  })
  for(const [i,hits] of columns.entries()){
    expect([...new Set(hits.map(h=>h[2]))],'everything above and below seat '+(i+1)).toEqual(['tile'+i])
    // From the number plate down to the name plate is most of the height of the car.
    expect(hits.at(-1)[1]-hits[0][1],'height of seat '+(i+1)).toBeGreaterThan((columns[1][0][0]-columns[0][0][0])*1.6)
  }
  const was=await pieces(g,'seats')
  await g.at(...columns[0][0]);await g.idle()
  await g.at(...columns[3].at(-1));await g.idle()
  expect(await pieces(g,'seats')).toEqual([was[3],was[1],was[2],was[0],was[4]])
})

test('people and pictures are carried to a new place',async({page,baseURL},info)=>{
  const g=await open(page,baseURL,info,10,'seats','Passengers')
  let was=await pieces(g,'seats')
  await g.drag('tile1','tile4')
  expect(await pieces(g,'seats')).toEqual([was[0],was[4],was[2],was[3],was[1]])
  // Let go over nothing, or where it started, and nothing has happened.
  was=await pieces(g,'seats')
  const from=await spot(page,'tile2')
  await g.drag('tile2',[from[0],from[1]-(await page.evaluate(()=>innerHeight))*.4])
  await g.drag('tile2',[from[0]+30,from[1]],from)
  expect(await pieces(g,'seats')).toEqual(was)
  // The whole puzzle can be done by carrying. Tapping two seats swaps them, so play the taps out to learn who sits where.
  const solved=freshPieces('seats');for(let k=0;k<S.seats.length;k+=2){const [i,j]=S.seats.slice(k,k+2);[solved[i],solved[j]]=[solved[j],solved[i]]}
  for(let i=0;i<5;i++){
    const now=await pieces(g,'seats'),j=now.indexOf(solved[i])
    if(j!==i&&!(await g.save()).done.seats)await g.drag('tile'+j,'tile'+i)
  }
  await expect(page.locator('#note .prize')).toContainText('Everyone is settled')
})

test('the family album is hung by hand',async({page,baseURL},info)=>{
  const g=await open(page,baseURL,info,1,'photos','Family album')
  const was=await pieces(g,'photos')
  await g.drag('tile0','tile3')
  expect(await pieces(g,'photos')).toEqual([was[3],was[1],was[2],was[0]])
})

test('luggage goes on the tray it is dropped on',async({page,baseURL},info)=>{
  const g=await open(page,baseURL,info,12,'weights','Bridge scale')
  expect(await pieces(g,'weights')).toEqual([0,0,0,0,0])
  const [[ax,ay],[bx]]=await Promise.all([spot(page,'tile0'),spot(page,'tile4')]),mid=(ax+bx)/2,gap=(bx-ax)/4
  await g.drag('tile0',[mid-gap*2,ay-gap*1.2])
  await g.drag('tile3',[mid+gap*2,ay-gap*1.2])
  const now=await pieces(g,'weights')
  expect([now[0],now[3]].sort()).toEqual([1,2])
  expect(now.filter(n=>!n)).toHaveLength(3)
  // And back on the planks.
  await g.drag('tile0',[mid,ay+gap*.3])
  expect((await pieces(g,'weights'))[0]).toBe(0)
})

test('the engine is driven along the line, and back',async({page,baseURL},info)=>{
  const g=await open(page,baseURL,info,2,'train','Railway')
  const line=await pieces(g,'train'),route=S.train.map(i=>'tile'+i)
  await g.drag('tile'+line.at(-1),...route.slice(0,3))
  expect(await pieces(g,'train')).toEqual([...line,...S.train.slice(0,3)])
  await g.drag(route[2],route[1])
  expect(await pieces(g,'train')).toEqual([...line,...S.train.slice(0,2)])
  await g.drag(...route.slice(1))
  await expect(page.locator('#note .prize')).toContainText('Bulb')
})

test('film is threaded in one stroke',async({page,baseURL},info)=>{
  const g=await open(page,baseURL,info,6,'film','Projector',{items:['Reel','Bulb','Belt'],fitted:{Reel:true,Bulb:true,Belt:true}})
  await g.drag(...S.film.map(i=>'tile'+i))
  expect(await pieces(g,'film')).toEqual(S.film)
})

test('wheels roll and rings turn under the finger',async({page,baseURL},info)=>{
  const g=await open(page,baseURL,info,10,'lamp','Signal repeater')
  const was=await pieces(g,'lamp'),[x,y]=await spot(page,'tile1')
  await g.drag([x,y],[x,y-54])
  expect(await pieces(g,'lamp')).toEqual([was[0],(was[1]+2)%8,was[2],was[3]])
  await g.drag([x,y],[x,y+28])
  expect(await pieces(g,'lamp')).toEqual([was[0],(was[1]+1)%8,was[2],was[3]])
})

test('the clock is set by its hands, or by the knobs below',async({page,baseURL},info)=>{
  const g=await open(page,baseURL,info,8,'dial','Tower clock')
  expect(await pieces(g,'dial')).toEqual([0,0])
  const point=(...a)=>page.evaluate(a=>window.bellweather.point(...a),a)
  const face=await point('dial',0,2.75,0),unit=(await point('dial',1,2.75,0))[0]-face[0]
  // A curved drag about a middle, from one hour to another. Fingers wander outwards as they turn something small.
  const arc=([x,y],r,from,to,out=r)=>Array.from({length:9},(_,k)=>{const a=(from+(to-from)*k/8)*Math.PI/6,R=(r+(out-r)*k/8)*unit;return [x+R*Math.sin(a),y-R*Math.cos(a)]})
  // The minute hand goes first, because at twelve it lies on top of the other.
  for(const [i,length] of [[1,.6],[0,.4]]){
    const hour=async()=>(await pieces(g,'dial'))[i],key='tile'+i
    // The hour hand creeps on with the minutes, as on any clock.
    const start=i?0:(await pieces(g,'dial'))[1]/12
    await g.drag(...arc(face,length,start,start+3))
    expect(await hour(),key+': the hand, swung to three').toBe(3)
    const knob=await point('part/dial/'+key)
    await g.drag(...arc(knob,.11,6,4,.3))
    expect(await hour(),key+': the knob, back two hours').toBe(1)
    await g.drag(...arc(knob,.11,1,11,.3))
    expect(await hour(),key+': the knob, on to eleven').toBe(11)
  }
})

test('a clue is read where it lies, and joins the puzzle it belongs to',async({page,baseURL},info)=>{
  const g=driver(page,info)
  await seed(page,{room:10,done:before('seats'),dusk:true})
  await page.goto(baseURL);await g.idle()
  await g.press('Clipboard')
  await expect(page.locator('dialog')).toBeHidden()
  await expect(g.note).toContainText('Kept in your clue book')
  // Straight from the clue to the puzzle. The paper now holds both.
  await g.press('Passengers')
  await expect(g.note.locator('.instruction')).toBeVisible()
  await expect(g.note).toContainText('Wilf snores')
  await expect(g.note).not.toContainText('still to find')
  // Folded away it stays away until it is opened again.
  await g.click(g.note.locator('.fold'))
  await expect(g.note).not.toContainText('Wilf snores')
  await g.press('Back');await g.press('Passengers')
  await expect(g.note).not.toContainText('Wilf snores')
  await g.click(g.note.locator('.fold'))
  await expect(g.note).toContainText('Wilf snores')
  // The clue book opens over a puzzle too, and closing it leaves the puzzle as it was.
  await g.press('Clue book')
  await expect(page.locator('dialog')).toContainText('Clue book')
  await g.press('Close')
  expect((await g.where()).view).toBe('seats')
})

test('a clue that has to be read opens a paper that was folded away',async({page,baseURL},info)=>{
  test.skip(info.project.name!=='laptop','on a phone the slate lies outside this view')
  const g=await open(page,baseURL,info,14,'gears','Mill gears',{seen:{14:true}}),fold=g.note.locator('.fold')
  await g.click(fold);await g.idle();await expect(fold).toHaveAttribute('aria-expanded','false')
  await g.hit('chalk');await expect(fold).toHaveAttribute('aria-expanded','true');await expect(g.note).toContainText('Sails quick, stone slow')
})

test('a clue that somebody says is heard while the paper stays folded away',async({page,baseURL},info)=>{
  const g=await open(page,baseURL,info,17,'keys','Cabinet',{seen:{17:true}}),fold=g.note.locator('.fold')
  await g.click(fold);await g.idle();await expect(fold).toHaveAttribute('aria-expanded','false')
  await g.press('Rosa');await expect(g.status()).toContainText('I’ll go last');await expect(fold).toHaveAttribute('aria-expanded','false')
  await g.click(fold);await expect(g.note).toContainText('I’ll go last')
})

test('a clue in sight is noted without leaving the puzzle',async({page,baseURL},info)=>{
  const g=await open(page,baseURL,info,14,'gears','Mill gears',{seen:{14:true}})
  await expect(g.note).toContainText('One clue still to find close by')
  await g.hit('chalk')
  expect((await g.where()).view,'the gears stay open').toBe('gears')
  await expect(g.note).toContainText('Sails quick, stone slow');await expect(g.note).not.toContainText('still to find')
})

test('the paper grows with every clue, and the puzzle stays under the finger',async({page,baseURL},info)=>{
  const g=await open(page,baseURL,info,17,'keys','Cabinet',{seen:{17:true}}),cabinet=()=>page.evaluate(()=>window.bellweather.point('keys')),[x,y]=await cabinet()
  for(const [name,words,left] of [['Edda','I have counted','Three clues still to find in this room'],['Rosa','I’ll go last','Two clues'],['Wilf','flour on my hands','One clue'],['Nils','only just found it','']]){
    await g.press(name)
    await expect(g.note).toContainText(words)
    if(left)await expect(g.note).toContainText(left);else await expect(g.note).not.toContainText('still to find')
    const now=await cabinet();expect(Math.hypot(now[0]-x,now[1]-y),'the cabinet, after '+name).toBeLessThan(1)
  }
})

// Each room as it is when its puzzle is next.
for(const [name,room,next] of [['kitchen',3,'photos'],['carriage',10,'seats'],['signal box',11,'levers'],['bridge',12,'weights']])test('furniture with nothing to hide still answers: '+name,async({page,baseURL},info)=>{
  const g=driver(page,info)
  await seed(page,{room,done:before(next),dusk:room>7,seen:{[room]:true}})
  await page.goto(baseURL);await g.idle()
  expect((await g.where()).room).toBe(room)
  // One place on the screen for every kind of thing. A tap can make Pip walk, and then everything is somewhere else.
  const spots=()=>page.evaluate(()=>{
    const grid={},found={},inside={}
    for(let y=90;y<innerHeight-90;y+=9)for(let x=9;x<innerWidth;x+=9)if(document.elementFromPoint(x,y)?.id==='world'&&!window.bellweather.means(x,y)){const k=window.bellweather.pokes(x,y);if(k)grid[x+' '+y]=k}
    // Well inside the thing: boats bob on the water, and what was their edge is sea a moment later.
    for(const [at,k] of Object.entries(grid)){
      const [x,y]=at.split(' ').map(Number),kind=k.replace(/\d+$/,''),n=[-9,0,9].flatMap(u=>[-9,0,9].map(v=>grid[x+u+' '+(y+v)])).filter(o=>o===k).length
      if(!(inside[kind]>=n)){inside[kind]=n;found[kind]=[x,y]}
    }
    return found
  }),still=await page.evaluate(()=>matchMedia('(prefers-reduced-motion: reduce)').matches)
  // Pip's own eyes only see part of a room. Pip looks round first, for the side with the most in it.
  if(eyes){
    const turn=i=>page.evaluate(yaw=>{const {at}=window.bellweather.pip;window.bellweather.stand(at.x,at.z,yaw,at.y)},i*Math.PI/4).then(()=>g.idle()),seen=[]
    for(let i=0;i<8;i++){await turn(i);seen.push(Object.keys(await spots()).length)}
    await turn(seen.indexOf(Math.max(...seen)))
  }
  const kinds=Object.keys(await spots()),home=await page.evaluate(()=>{const {at,yaw}=window.bellweather.pip;return [at.x,at.z,yaw,at.y]})
  expect(kinds.length).toBeGreaterThan(1)
  for(const kind of kinds){
    let spot=(await spots())[kind];if(!spot){await page.evaluate(h=>window.bellweather.stand(...h),home);await g.idle();spot=(await spots())[kind]}
    // The shake is over in half a second, so the page itself has to look out for it.
    await page.evaluate(()=>{document.querySelector('#message').textContent='';window.shook=0;const look=()=>{window.shook=Math.max(window.shook,window.bellweather.shaking());window.looking=requestAnimationFrame(look)};cancelAnimationFrame(window.looking);look()})
    await g.at(...spot)
    await expect(g.status(),'there is something to say about '+kind).not.toBeEmpty()
    // Water splashes, everything else gives a little.
    if(!still&&kind!=='splash')await expect.poll(()=>page.evaluate(()=>window.shook),{message:kind+' shakes'}).toBeGreaterThan(0)
    expect(await g.where()).toMatchObject({view:'',focus:''})
    await expect(page.locator('dialog')).toBeHidden()
    await g.idle()
  }
})

test('a book gives when it is touched, and the page stays open',async({page,baseURL},info)=>{
  const g=driver(page,info)
  await page.emulateMedia({reducedMotion:'no-preference'})
  await seed(page,{room:4,done:{mail:true,enter:true,photos:true,pipes:true,music:true,train:true}})
  await page.goto(baseURL);await g.idle();await g.look('Bookshelf')
  await expect(g.note).toContainText('Maintenance log')
  const p=await page.evaluate(()=>window.bellweather.locate('book1'))
  // The book stands still again after half a second, so the page itself has to look out for it.
  await page.evaluate(()=>{window.shook=0;const look=()=>{window.shook=Math.max(window.shook,window.bellweather.shaking());requestAnimationFrame(look)};look()})
  await g.at(p.x,p.y)
  await expect.poll(()=>page.evaluate(()=>window.shook),{message:'the book gives'}).toBe(1)
  await g.idle();expect(await g.where()).toMatchObject({focus:'shelf'})
  await expect(g.note).toContainText('Maintenance log')
})

// Nothing may be cut off by the window: indoors the whole room, and out of doors Pip.
const windows=[[1440,900],[1333,636],[1000,477],[844,390],[820,1180],[600,900],[390,844],[360,640],[320,568]]
test('every room fits the window',async({page,baseURL},info)=>{
  test.skip(info.project.name!=='laptop','this test sets its own sizes');test.skip(...fromOutside)
  const g=driver(page,info),seen=Object.fromEntries(J.rooms.map((_,i)=>[i+9,true]))
  // How far the room reaches past each side, once the camera has settled after a resize.
  const outside=()=>page.evaluate(()=>{const [l,t,r,b]=window.bellweather.frame();return Object.entries({left:-l,top:-t,right:r-innerWidth,bottom:b-innerHeight}).filter(([,over])=>over>1).map(([side,over])=>side+' '+Math.round(over)).join(', ')})
  await seed(page,{room:0,done:before(J.ids.at(-1)),dusk:true,seen})
  await page.goto(baseURL);await g.idle()
  for(let room=0;room<J.rooms.length+9;room++){
    await page.evaluate(r=>{const s=JSON.parse(localStorage.getItem('bellweather-1'));localStorage.setItem('bellweather-1',JSON.stringify({...s,room:r}))},room)
    await page.reload();await g.idle()
    for(let turn=0;turn<2;turn++){
      for(const [width,height] of windows){
        await page.setViewportSize({width,height});await g.idle()
        await expect.poll(outside,{message:`room ${room} at ${width}×${height}`,intervals:[20,40,80,160]}).toBe('')
      }
      await page.setViewportSize({width:1440,height:900});await g.idle()
      await g.press('Rotate right')
    }
  }
})

test('the opening flight ends behind Pip, with the door and the postbox in sight',async({page,baseURL},info)=>{
  test.skip(info.project.name!=='laptop','this test sets its own sizes')
  await page.emulateMedia({reducedMotion:'no-preference'})
  // Every size starts a new game.
  await page.addInitScript(()=>localStorage.clear())
  for(const [width,height] of [[1333,636],[1000,477],[390,844]]){
    await page.setViewportSize({width,height})
    await page.goto(baseURL)
    // From the first frame on there is a town to look at, and the way in stands beside it.
    await expect(page.getByRole('button',{name:'Open postcard'})).toBeVisible()
    await expect(page.locator('dialog h2')).toHaveText('A Letter for Nobody',{timeout:30000})
    await page.getByRole('button',{name:'Explore the garden'}).click()
    await expect.poll(()=>page.evaluate(()=>window.bellweather.idle()),{timeout:15000}).toBe(true)
    const seen=await page.evaluate(()=>({pip:window.bellweather.frame(),names:['Postbox','Entrance hall'].filter(n=>window.bellweather.find(n)),room:window.bellweather.where().room}))
    expect(seen.room).toBe(0)
    expect(seen.names,`${width}×${height}`).toEqual(['Postbox','Entrance hall'])
    const [l,top,r,bottom]=seen.pip;expect(Math.max(-l,-top,r-width,bottom-height),`Pip at ${width}×${height}`).toBeLessThanOrEqual(0)
  }
})
