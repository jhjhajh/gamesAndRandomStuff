import {test,expect,driver,seed,chapterOne,atRest,eyes} from './helpers.js'
import {J,FIRST} from '../games/bellweather/chapters.js'

// The rooms behave like an escape room: nothing is pointed out, everything in
// sight answers a tap from wherever the player stands, and no walk is one way.
const order=[...chapterOne,'register','dial',...J.ids]
const before=id=>Object.fromEntries(order.slice(0,order.indexOf(id)).map(k=>[k,true]))
const everySeen=Object.fromEntries(J.rooms.map((_,i)=>[i+FIRST,true]))
const markers='#destinations button:not([hidden])'
const showing=page=>page.locator(markers).evaluateAll(all=>all.filter(e=>getComputedStyle(e).opacity!=='0'&&getComputedStyle(e).pointerEvents!=='none').length)

test('with the key in hand the front door opens from any close-up',async({page,baseURL},info)=>{
  const g=driver(page,info)
  await seed(page,{room:0,done:{mail:true},items:['House key'],notes:{rear:['',''],address:['','']}})
  await page.goto(baseURL);await g.idle()
  await g.press('Postbox')
  expect((await g.where()).focus).toBe('mail')
  await g.press('Entrance hall')
  await expect(page.locator('h1')).toHaveText('Entrance hall')
  await expect(g.status()).toContainText('The key turns')
  expect((await g.save()).items).toEqual([])
})

test('without the key the door stays shut and does not give the answer away',async({page,baseURL},info)=>{
  const g=driver(page,info)
  await seed(page,{room:0,done:{}})
  await page.goto(baseURL);await g.idle()
  await g.press('Entrance hall')
  await expect(g.status()).toContainText('Locked')
  await expect(g.status()).not.toContainText(/postbox/i)
  await expect(page.locator('h1')).toHaveText('Front garden')
})

test('nothing is marked until the player asks',async({page,baseURL},info)=>{
  const g=driver(page,info)
  await seed(page,{room:4,done:before('light')})
  await page.goto(baseURL);await g.idle()
  expect(await page.locator(markers).count(),'the marks exist for the keyboard').toBeGreaterThan(3)
  expect(await showing(page)).toBe(0)
  await g.press('Menu');await g.press(/Show clues and puzzles/)
  // Through Pip's own eyes that is only what is in the picture.
  expect(await showing(page)).toBeGreaterThan(eyes?0:3)
  await g.press('Menu');await g.press(/Show clues and puzzles/)
  expect(await showing(page)).toBe(0)
  // A hint marks one thing and leaves the rest alone.
  await g.press('Hint');await g.press('Where is that?')
  expect(await showing(page)).toBe(1)
})

const last={0:'mail',1:'photos',2:'train',3:'pipes',4:'light',5:'music',6:'film',7:'final',8:'register'}
for(const [part,rooms] of [['downstairs',[0,1,2,3,4]],['upstairs',[5,6,7,8]],['the railway',[9,10,11,12]],['the town',[13,14,15]],['the hill and the square',[16,17,18]]])test('one look leads to the next without stepping back · '+part,async({page,baseURL},info)=>{
  const g=driver(page,info),{width,height}=page.viewportSize(),whole=p=>width<height||Math.min(p.x,width-p.x,p.y,height-p.y)>=40
  await page.goto(baseURL)
  for(const room of rooms){
    const goal=last[room]||J.ids.find(k=>J.locations[k]===room)
    const done={...before(goal),...(room?{enter:true}:{})}
    await page.evaluate(s=>localStorage.setItem('bellweather-1',s),JSON.stringify({room,done,pieces:{},items:[],notes:{},physical:true,v8:true,linked:true,fitted:{},started:true,turned:true,dusk:true,seen:everySeen}))
    await page.reload();await g.idle()
    let looks=0
    for(let turn=0;turn<(eyes?4:2);turn++){
      const tried=new Set
      // From each close-up pick something else in sight that has not been tried. What is only a sliver behind a button or at the edge does not count.
      // The hem of a curtain, for one, sways into the picture there and out again. A phone held upright shows so little beside a close-up that all of it counts.
      for(let n=0;n<14;n++){
        const from=await g.where(),all=await page.evaluate(t=>window.bellweather.reach(t),!!g.mobile),next=all.find(p=>p.acts&&!p.own&&p.leads===undefined&&p.clean&&whole(p)&&!tried.has(p.key))
        if(!next)break
        tried.add(next.key);const words=await g.hear(()=>g.at(next.x,next.y))
        // The town calendar has a page to read before it opens.
        for(const leaf=page.locator('dialog[open] button');await leaf.count();await g.idle())await g.click(leaf.first())
        const now=await g.where()
        // Someone with a word to say is heard from where you are, and a clue is noted beside the puzzle it belongs to. Anything else brings you close.
        if(next.says)expect(words,next.key+' answers').toBeTruthy()
        if(next.aids)expect((await g.save()).notes[next.is],next.key+' is noted').toBeTruthy()
        expect(now.focus,'room '+room+': '+next.key+' from '+(from.focus||'the room')).toBe(next.says||next.aids?from.focus:next.is)
        looks++
      }
      if((await g.where()).focus)await g.press('Back')
      await g.press('Rotate right');if(!eyes)await g.press('Rotate right')
    }
    expect(looks,'things to look at in room '+room).toBeGreaterThan(1)
  }
})

test('every place a puzzle needs can be walked to at every stage',async({page,baseURL},info)=>{
  test.skip(info.project.name!=='laptop','the routes are the same on every screen');test.skip(...atRest)
  const g=driver(page,info)
  await seed(page,{room:0,done:{mail:true,enter:true},seen:everySeen})
  await page.goto(baseURL);await g.idle()
  const facts={places:{mail:0,photos:1,pipes:3,music:5,train:2,light:4,drawers:4,film:6,final:7,register:8,dial:8,...J.locations},
    clues:{mail:[0],photos:[2],pipes:[1,3],music:[3],train:[5],drawers:[4],film:[6,4],register:[8],dial:[8],...Object.fromEntries(J.ids.map(k=>[k,(J.links[k]||[]).map(c=>J.foundAt[c]).filter(n=>n!==undefined)]))}}
  for(const goal of order.filter(k=>k!=='enter')){
    const done={...before(goal),...(goal==='mail'?{}:{enter:true})}
    const roads=await page.evaluate(d=>window.bellweather.roads(d),done)
    const reach=from=>{const seen=new Set([from]);for(const r of seen)for(const to of roads[r]?.stands||[])seen.add(to);return seen}
    for(const [room,r] of roads.entries())if(r)for(const to of r.says)expect(r.stands,'something to tap in room '+room+' for the way to '+to).toContain(to)
    const everywhere=reach(goal==='mail'?0:facts.places[goal])
    for(const room of everywhere){
      const there=reach(room)
      for(const need of new Set([facts.places[goal],...facts.clues[goal]||[]]))expect(there.has(need),goal+': room '+need+' from room '+room).toBe(true)
      // Someone who only ever walks through the bright doors gets there too.
      const lit=new Set([room]);for(const r of lit)for(const to of roads[r].lit)lit.add(to)
      expect(lit.has(facts.places[goal]),goal+': bright doors from room '+room).toBe(true)
    }
  }
})

test('everything out of doors can be walked up to',async({page,baseURL},info)=>{
  test.skip(info.project.name!=='laptop','the ground is the same on every screen');test.skip(...atRest)
  const g=driver(page,info)
  await page.goto(baseURL)
  // One stage in each chapter, and the town as it is at the very end. On the far side of the water before the bridge is mended, too.
  for(const [room,goal] of [[0,'mail'],[9,'dial'],[12,'rings'],[0,'name'],[14,'gears'],[15,'oven'],[15,'ropes'],[18,'keys'],[18,'calendar'],[18,'']]){
    const done=goal?before(goal):Object.fromEntries(order.map(k=>[k,true]))
    await page.evaluate(s=>localStorage.setItem('bellweather-1',s),JSON.stringify({room,done,pieces:{},items:[],notes:{},physical:true,v8:true,linked:true,fitted:{},started:true,turned:true,dusk:true,seen:everySeen}))
    await page.reload();await g.idle()
    expect(await page.evaluate(()=>window.bellweather.stranded()),goal?'before '+goal:'at the end').toEqual([])
  }
})

for(const [from,goal,where,...way] of [[6,'register','clock tower','Entrance hall','Workshop','Clock tower'],[4,'lanterns','square','Entrance hall','Front garden','The square'],[13,'stars','light','Bellweather','The light']])test('asked once, the brass sign shows the way out of every room until the '+where,async({page,baseURL},info)=>{
  const g=driver(page,info),heading=page.locator('h1'),sign=page.locator('#destinations [data-important=true]:not([hidden])')
  await seed(page,{room:from,done:before(goal),dusk:true,seen:everySeen})
  // Some of these places are two chapters on. None of their scenery has been built yet.
  await page.goto(baseURL);await g.idle()
  await g.press('Hint');await g.press('Where is that?')
  await expect(g.note).toContainText(/Go to the [a-z ]+\. The brass sign shows which way\./)
  // Somebody who has lost the way altogether can open the map from there, once there is more to it than the house.
  if(order.indexOf(goal)>order.indexOf('dial')){await g.press('Town map');await expect(page.locator('dialog h2')).toHaveText('Town map');await g.press('Stay here')}
  for(const next of way){
    for(let side=0;side<4&&!await sign.count();side++)await g.press('Rotate right')
    // Through Pip's own eyes the sign waits at the edge until Pip has turned that way.
    if(eyes&&next==='Workshop'){await page.evaluate(()=>window.bellweather.toward('clock'));await g.idle()}
    await expect(sign,'one sign on the way to '+next).toHaveCount(1)
    if(next==='Workshop'){
      // The way on is the clock on the wall. The sign stands right by it, whatever else could be marked in the hall.
      const pin=await sign.boundingBox(),clock=await page.evaluate(()=>window.bellweather.locate('clock'))
      expect(Math.abs(pin.x+pin.width/2-clock.x),'to the side of the clock').toBeLessThan(40)
      expect(clock.y-pin.y-pin.height/2,'above the clock').toBeGreaterThan(20);expect(clock.y-pin.y-pin.height/2).toBeLessThan(eyes?420:140)
    }
    await g.click(sign);await g.idle()
    await expect(heading).toHaveText(next)
  }
})

test('the back stairs say where they come out, once',async({page,baseURL},info)=>{
  const g=driver(page,info);await seed(page,{room:5,dusk:true,done:Object.fromEntries(chapterOne.slice(0,5).map(id=>[id,true]))});await page.goto(baseURL);await g.idle()
  await g.press('Kitchen');await expect(g.status()).toContainText('Down the back stairs')
  await g.press('Bedroom');await expect(g.status()).toContainText('Up the back stairs')
  await g.press('Kitchen');await expect(page.locator('h1')).toHaveText('Kitchen');await expect(page.locator('#message')).not.toContainText('Down the back stairs')
})

test('a finger on the furniture never opens the door beside it',async({page,baseURL},info)=>{
  test.skip(...atRest)
  const g=driver(page,info)
  await seed(page,{room:1,done:{},seen:everySeen,dusk:true})
  await page.goto(baseURL)
  let tried=0
  for(const room of [1,2,3,4,5,6,7,8,...J.rooms.map((_,i)=>i+FIRST)]){
    await page.evaluate(now=>localStorage.setItem('bellweather-1',JSON.stringify({...JSON.parse(localStorage.getItem('bellweather-1')),...now})),{room,done:before(room<FIRST?'register':'calendar')})
    await page.reload();await g.idle()
    for(let turn=0;turn<4;turn++){
      const {wrong,n}=await page.evaluate(touch=>{
        const {reach,pokes,means}=window.bellweather,doors=new Set(reach(touch).filter(p=>p.leads!==undefined).map(p=>p.key)),wrong=[];let n=0
        for(let y=70;y<innerHeight-80;y+=12)for(let x=6;x<innerWidth;x+=12)if(pokes(x,y)){n++;const key=means(x,y,touch);if(doors.has(key))wrong.push(key+' at '+x+', '+y)}
        return {wrong:wrong.slice(0,3),n}
      },!!g.mobile)
      expect(wrong,'room '+room+', side '+turn).toEqual([]);tried+=n
      await g.press('Rotate right')
    }
  }
  expect(tried,'points on furniture').toBeGreaterThan(400)
})

test('a label never takes a tap meant for what is beside it',async({page,baseURL},info)=>{
  test.skip(info.project.name!=='phone','a mouse has no near misses')
  const g=driver(page,info)
  await seed(page,{room:1,done:{mail:true,enter:true}})
  await page.goto(baseURL);await g.idle()
  await g.open('Family album');await g.press('Hint');await g.press('Back')
  await expect(page.locator('.destination').filter({hasText:'Living room'})).toBeVisible()
  await g.press('Wall clock')
  await expect(page.locator('h1')).toHaveText('Entrance hall')
  await expect(g.note).toContainText('The hall clock')
})

test('in a close-up a tap on the wall does nothing, and one on the sky steps back',async({page,baseURL},info)=>{
  const g=driver(page,info)
  await seed(page,{room:0,done:{}})
  await page.goto(baseURL);await g.idle()
  await g.press('House sign');const near=await g.where();expect(near.focus).toBe('address')
  // A bare spot, well clear of anything that would answer.
  const bare=async solid=>{
    const spot=await page.evaluate(([solid,touch])=>{
      const {means,pokes,solid:hits}=window.bellweather,quiet=(x,y)=>document.elementFromPoint(x,y)?.id==='world'&&!means(x,y,touch)&&!pokes(x,y)&&hits(x,y)===solid
      for(let y=80;y<innerHeight-60;y+=12)for(let x=14;x<innerWidth-14;x+=12)if([[0,0],[10,0],[-10,0],[0,10],[0,-10]].every(([i,j])=>quiet(x+i,y+j)))return [x,y]
    },[solid,!!g.mobile])
    expect(spot,solid?'bare wall':'sky').toBeTruthy();await g.at(...spot);await g.idle()
  }
  await bare(true);expect(await g.where()).toEqual(near)
  await bare(false);expect(await g.where()).toMatchObject({view:'',focus:''})
})

test('a paper that was folded away opens again for another puzzle',async({page,baseURL},info)=>{
  const g=driver(page,info),fold=g.note.locator('.fold')
  await seed(page,{room:J.locations.weights,done:before('weights'),dusk:true,seen:everySeen})
  await page.goto(baseURL);await g.idle()
  await g.press(J.names.weights);await g.click(fold);await expect(fold).toHaveAttribute('aria-expanded','false')
  await g.press('Back');await g.press(J.names.rings);await expect(fold).toHaveAttribute('aria-expanded','true')
})

test('zooming out leaves a close-up and a puzzle',async({page,baseURL},info)=>{
  test.skip(info.project.name!=='laptop','the wheel belongs to a mouse')
  const g=driver(page,info)
  await seed(page,{room:1,done:{mail:true,enter:true},notes:{chair:['','']}})
  await page.goto(baseURL);await g.idle()
  await g.press('Family album')
  expect((await g.where()).view).toBe('photos')
  // One sweep of the wheel. Sent in one go, because a slow machine would break it up into several.
  await page.evaluate(()=>{for(let i=0;i<4;i++)document.querySelector('#world').dispatchEvent(new WheelEvent('wheel',{deltaY:120,clientX:700,clientY:450,bubbles:true,cancelable:true}))})
  await g.idle()
  // The rest of the same scroll does not also shrink the room.
  expect(await g.where()).toMatchObject({view:'',focus:'',zoom:1})
})

test('one pinch leaves a puzzle in Safari too, and does nothing more',async({page,baseURL},info)=>{
  test.skip(info.project.name!=='phone','a pinch takes two fingers')
  const g=driver(page,info)
  await seed(page,{room:1,done:{mail:true,enter:true},notes:{chair:['','']}})
  await page.goto(baseURL);await g.idle()
  await g.press('Family album')
  expect((await g.where()).view).toBe('photos')
  // Besides the two fingers, Safari sends events of its own about the pinch, and goes on with them until the fingers lift.
  await page.evaluate(()=>{
    const c=document.querySelector('#world');c.setPointerCapture=()=>{}
    const finger=(type,id,x)=>c.dispatchEvent(new PointerEvent(type,{pointerId:id,pointerType:'touch',isPrimary:id===11,clientX:x,clientY:420,buttons:1,bubbles:true,cancelable:true}))
    const pinch=(type,scale)=>c.dispatchEvent(Object.assign(new Event(type,{bubbles:true,cancelable:true}),{scale}))
    finger('pointerdown',11,100);finger('pointerdown',12,300);pinch('gesturestart',1)
    for(const scale of [.85,.65,.45,.3]){finger('pointermove',11,200-100*scale);finger('pointermove',12,200+100*scale);pinch('gesturechange',scale)}
    finger('pointerup',11,170);finger('pointerup',12,230);pinch('gestureend',.3)
  })
  await g.idle()
  expect(await g.where()).toMatchObject({view:'',focus:'',zoom:1})
})

test('the camera glides, however long it has been at rest',async({page,baseURL},info)=>{
  await page.emulateMedia({reducedMotion:'no-preference'})
  const g=driver(page,info);await seed(page,{room:1,done:before('pipes'),seen:everySeen});await page.goto(baseURL);await g.idle()
  // Where the camera is in every picture from here on, and how much of its whole way it comes in the first one that moves.
  const first=async act=>{
    await page.waitForTimeout(700)
    await page.evaluate(()=>{const all=window.track=[],look=t=>{all.push([t,...window.bellweather.camera().at]);window.tracking=requestAnimationFrame(look)};window.tracking=requestAnimationFrame(look)})
    await page.waitForTimeout(100);await act();await g.idle()
    return page.evaluate(()=>{
      cancelAnimationFrame(window.tracking);const all=window.track,far=(a,b)=>Math.hypot(...[1,2,3].map(i=>a[i]-b[i])),i=all.findIndex(a=>far(a,all[0])>1e-4)
      // A slow computer shows fewer pictures, and comes further with each.
      return {way:far(all[0],all.at(-1)),part:far(all[i],all[0])/far(all[0],all.at(-1)),fair:1-Math.exp(-Math.max(12,all[i][0]-all[i-1][0])/59)}
    })
  }
  await g.press('Wall clock')
  for(const act of [()=>page.keyboard.press('Escape'),()=>g.press('Wall clock')]){const {way,part,fair}=await first(act);expect(way).toBeGreaterThan(.5);expect(part).toBeLessThan(fair+.06)}
})

test('nobody is in two places at once',async({page,baseURL},info)=>{
  test.skip(info.project.name!=='laptop','who is where does not depend on the screen');test.skip(...atRest)
  const g=driver(page,info),town=[0,...J.rooms.map((_,i)=>i+FIRST).filter(i=>i>12)],twice=[]
  await page.goto(baseURL)
  // The friends come home with the first morning of part two.
  for(const goal of [...J.ids.slice(J.ids.indexOf('name')+1),'']){
    const done=goal?before(goal):Object.fromEntries(order.map(k=>[k,true])),at={}
    await page.evaluate(s=>localStorage.setItem('bellweather-1',s),JSON.stringify({room:13,done,pieces:{},items:[],notes:{},physical:true,v8:true,linked:true,fitted:{},started:true,turned:true,dusk:true,seen:everySeen}))
    await page.reload();await g.idle()
    for(const room of town){
      if(!await page.evaluate(i=>window.bellweather.visit(i),room))continue
      await g.idle()
      for(const who of await g.who())(at[who]??=[]).push(room)
    }
    for(const [who,rooms] of Object.entries(at))if(rooms.length>1)twice.push((goal?'before '+goal:'at the end')+': '+who+' in '+rooms.map(i=>J.rooms[i-FIRST]?.name||'Front garden').join(' and '))
  }
  expect(twice).toEqual([])
})
