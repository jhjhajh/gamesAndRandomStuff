import {test,expect,driver,seed,chapterOne} from './helpers.js'
import AxeBuilder from '@axe-core/playwright'

// The interface must fit and never stack on itself, from a small phone held
// sideways to a wide laptop, in every mode: room, close look, puzzle, panel.
const sizes={
  'laptop 1440×900':[1440,900],'laptop 1280×720':[1280,720],'tablet 820×1180':[820,1180],
  'phone 390×844':[390,844],'small phone 360×640':[360,640],'phone sideways 844×390':[844,390]
}
const parts=['#brand','h1','#tracker','nav','footer','#note','#message','.bar','#destinations button']

async function problems(page){
  return page.evaluate(parts=>{
    const W=innerWidth,H=innerHeight,boxes=[],out=[]
    for(const sel of parts)for(const el of document.querySelectorAll(sel)){
      const s=getComputedStyle(el),r=el.getBoundingClientRect()
      if(el.closest('[hidden]')||s.display==='none'||s.visibility==='hidden'||s.opacity==='0'||!r.width||!r.height)continue
      if(el.closest('dialog'))continue
      if(r.left<-.5||r.top<-.5||r.right>W+.5||r.bottom>H+.5)out.push(sel+' leaves the screen')
      boxes.push([el.title||el.getAttribute('aria-label')||sel,r])
    }
    for(let i=0;i<boxes.length;i++)for(let j=i+1;j<boxes.length;j++){
      const [a,A]=boxes[i],[b,B]=boxes[j]
      if(a==='#brand'&&b==='h1')continue
      const x=Math.min(A.right,B.right)-Math.max(A.left,B.left),y=Math.min(A.bottom,B.bottom)-Math.max(A.top,B.top)
      if(x>1&&y>1)out.push(a+' overlaps '+b)
    }
    const d=document.querySelector('dialog[open]')
    if(d){const r=d.getBoundingClientRect();if(r.top<0||r.bottom>H||r.left<0||r.right>W)out.push('dialog leaves the screen')}
    return out
  },parts)
}

for(const [name,[width,height]] of Object.entries(sizes)){
  test('layout holds · '+name,async({page,baseURL},info)=>{
    test.skip(info.project.name!=='laptop','one pass covers every size')
    await page.setViewportSize({width,height})
    const g=driver(page,info)
    const check=async mode=>expect(await problems(page),mode+' at '+name).toEqual([])
    await seed(page,{room:5,done:{mail:true,enter:true,photos:true,pipes:true},items:['Reel','Winder']})
    await page.goto(baseURL);await g.idle()
    await check('room')
    await g.press('Pillow');await check('close look')
    // The empty socket is mentioned as the box opens, so paper, message and bag are all up at once.
    await g.press('Back');await g.press('Music box')
    await expect(g.status()).toBeVisible();await check('puzzle with message')
    await g.click(g.note.locator('.fold'));await check('puzzle with its paper folded')
    await g.click(g.note.locator('.fold'))
    await g.press('Menu');await check('menu');await g.press('Continue')
    await g.press('Back')
    await g.press('Clue book');await check('clue book');await g.press('Close')
    await g.press('Hint');await check('hint')
    for(const next of ['Where is that?','Give me a clue','Another clue','Show the answer']){await g.press(next);await check(next)}
    await g.press('Close')
  })
}

test('signs and pins keep clear of the title, the buttons and each other',async({page,baseURL},info)=>{
  test.skip(info.project.name!=='laptop','this test sets its own sizes')
  const g=driver(page,info),{J}=await import('../games/bellweather/chapters.js')
  await seed(page,{room:1,marks:true,dusk:true,seen:Object.fromEntries(Array.from({length:19},(_,i)=>[i,true])),done:Object.fromEntries([...chapterOne,'register','dial',...J.ids.slice(0,J.ids.indexOf('lanterns'))].map(k=>[k,true]))})
  await page.goto(baseURL);await g.idle()
  for(const [width,height] of [[1000,477],[390,844],[360,640]]){
    await page.setViewportSize({width,height})
    for(const room of [1,8,12,15,17]){
      await page.evaluate(i=>window.bellweather.visit(i),room)
      for(let side=0;side<4;side++){
        await g.idle();expect(await problems(page),['room',room,'side',side,'at',width].join(' ')).toEqual([])
        await page.keyboard.press('e')
      }
    }
  }
})

test('tower puzzle fits a small phone',async({page,baseURL},info)=>{
  test.skip(info.project.name!=='laptop','sized explicitly')
  await page.setViewportSize({width:360,height:640})
  const g=driver(page,info)
  await seed(page,{room:8,done:Object.fromEntries(chapterOne.map(k=>[k,true])),dusk:true})
  await page.goto(baseURL);await g.idle()
  await g.open('Tower bells')
  expect(await problems(page)).toEqual([])
  for(let i=0;i<6;i++)expect(await page.evaluate(k=>window.bellweather.locate(k),'tile'+i),'bell '+i+' can be tapped').not.toBeNull()
})

test('new machines fit a small phone',async({page,baseURL},info)=>{
  test.skip(info.project.name!=='laptop','sized explicitly')
  await page.setViewportSize({width:360,height:640})
  const g=driver(page,info),before=[...chapterOne,'register','dial']
  const list=[['ticket','Ticket machine',9,9],['seats','Passengers',10,5],['lamp','Signal repeater',10,4],['levers','Lever frame',11,5],['weights','Bridge scale',12,5],['rings','Turntable',12,3],['name','Nameplate',12,4]]
  await page.goto(baseURL)
  for(const [i,[id,name,room,parts]] of list.entries()){
    const done=Object.fromEntries([...before,...list.slice(0,i).map(l=>l[0])].map(k=>[k,true]))
    await page.evaluate(s=>localStorage.setItem('bellweather-1',s),JSON.stringify({room,done,pieces:{},items:[],notes:{},physical:true,v8:true,linked:true,fitted:{},started:true,turned:true,dusk:true}))
    await page.reload();await g.idle()
    await g.open(name)
    expect(await problems(page),id).toEqual([])
    const at=await page.evaluate(n=>Array.from({length:n},(_,i)=>window.bellweather.locate('tile'+i)),parts)
    for(const [k,p] of at.entries())expect(p,id+' part '+k+' can be tapped').not.toBeNull()
  }
})

test('every later puzzle leaves room for its paper and buttons',async({page,baseURL},info)=>{
  test.skip(info.project.name!=='laptop','this test sets its own sizes')
  const g=driver(page,info),{J}=await import('../games/bellweather/chapters.js')
  const early=[...chapterOne,'register','dial'],seen=Object.fromEntries(J.rooms.map((_,i)=>[i+9,true]))
  await page.goto(baseURL)
  for(const [n,id] of J.ids.entries()){
    // With every clue read, the paper is as long as it ever gets.
    const notes=Object.fromEntries((J.links[id]||[]).map(c=>[c,true])),done=Object.fromEntries([...early,...J.ids.slice(0,n)].map(k=>[k,true]))
    await page.setViewportSize({width:1440,height:900})
    await page.evaluate(s=>localStorage.setItem('bellweather-1',s),JSON.stringify({room:J.locations[id],done,notes,seen,pieces:{thursday:true},items:[],physical:true,v8:true,linked:true,fitted:{},started:true,turned:true,dusk:true}))
    await page.reload();await g.idle()
    await g.open(J.names[id]);expect((await g.where()).view).toBe(id)
    for(const [width,height] of [[1440,900],[1000,477],[844,390],[820,1180],[390,844],[360,640]]){
      await page.setViewportSize({width,height});await g.idle()
      expect(await problems(page),id+` at ${width}×${height}`).toEqual([])
    }
  }
})

test('no accessibility violations in the room, a puzzle and every panel',async({page,baseURL},info)=>{
  const g=driver(page,info)
  await seed(page,{room:1,done:{mail:true,enter:true},items:['Reel']})
  await page.goto(baseURL);await g.idle()
  const audit=async mode=>{
    const {violations}=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa']).exclude('#world').analyze()
    expect(violations.map(v=>v.id+': '+v.nodes.map(n=>n.target.join(' ')).join(', ')),mode).toEqual([])
  }
  await audit('room')
  await g.open('Family album')
  await audit('puzzle')
  await g.press('Hint');await audit('hints')
  await g.press('Back')
  await g.press('Wall clock');await audit('a clue laid beside its object')
  await g.press('Back');await g.press('Clue book');await audit('clue book')
  await page.keyboard.press('Escape');await g.press('Menu');await audit('menu')
  await g.press('Controls');await audit('controls panel')
  await page.keyboard.press('Escape');await g.press('Menu');await g.press('Chapter progress');await audit('progress panel')
})

test('the town map shows where you are, fits every screen and takes you there',async({page,baseURL},info)=>{
  test.skip(info.project.name!=='laptop','this test sets its own sizes')
  const g=driver(page,info),{J}=await import('../games/bellweather/chapters.js')
  await seed(page,{room:12,dusk:true,seen:Object.fromEntries(Array.from({length:19},(_,i)=>[i,true])),done:Object.fromEntries([...chapterOne,'register','dial',...J.ids].map(k=>[k,true]))})
  await page.goto(baseURL);await g.idle()
  const open=async()=>{await g.press('Menu');await g.press('Town map')}
  await open()
  const {violations}=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa']).exclude('#world').analyze()
  expect(violations.map(v=>v.id)).toEqual([])
  for(const [name,[width,height]] of Object.entries(sizes)){
    await page.setViewportSize({width,height})
    expect(await page.evaluate(()=>{
      const out=[],map=document.querySelector('.map').getBoundingClientRect(),names=[...document.querySelectorAll('.map span')].map(e=>[e.textContent,e.getBoundingClientRect()])
      for(const b of document.querySelectorAll('.map button')){const r=b.getBoundingClientRect();if(Math.min(r.width,r.height)<24)out.push(b.textContent+' is too small to tap')}
      names.forEach(([a,A],i)=>{
        if(A.left<map.left-1||A.right>map.right+1||A.bottom>map.bottom+1)out.push(a+' leaves the map')
        names.slice(i+1).forEach(([b,B])=>{if(Math.min(A.right,B.right)-Math.max(A.left,B.left)>1&&Math.min(A.bottom,B.bottom)-Math.max(A.top,B.top)>1)out.push(a+' overlaps '+b)})
      })
      return out
    }),name).toEqual([])
  }
  await expect(page.locator('.map [aria-current]')).toHaveText('The bridge')
  await expect(page.locator('.map button')).toHaveCount(10,{timeout:4000})
  await g.press('Clock tower')
  await expect(page.locator('h1')).toHaveText('Clock tower')
  await open()
  await g.click(page.locator('.map').getByRole('button',{name:'Clock tower'}));await g.idle()
  await expect(page.locator('dialog')).toBeHidden()
  await expect(page.locator('h1')).toHaveText('Clock tower')
})

test('wherever Pip stands, every name on the map can be read',async({page,baseURL},info)=>{
  const g=driver(page,info),{J}=await import('../games/bellweather/chapters.js'),{places}=await import('../games/bellweather/map.js')
  await seed(page,{room:12,dusk:true,seen:Object.fromEntries(Array.from({length:19},(_,i)=>[i,true])),done:Object.fromEntries([...chapterOne,'register','dial',...J.ids].map(k=>[k,true]))})
  await page.goto(baseURL);await g.idle()
  // All round the name of each open place, in steps of a few metres.
  const spots=await page.evaluate(names=>names.flatMap(([i,x,z])=>{
    const {world}=window.bellweather,out=[]
    for(let u=-16;u<=16;u+=5.4)for(let v=-10;v<=10;v+=4)if(world.room(x+u,z+v,i)===i){const y=world.floor.stand(x+u,z+v,world.floor.base(x+u,z+v)+.1,1.2);if(y!==null)out.push([i,x+u,z+v,y])}
    return out
  }),places.filter(([i])=>[0,9,12,14,15,18].includes(i)).map(([i,x,y,w,h])=>[i,(x+w/2-165)/2.5,(y+h-273.4)/3.1]))
  expect(spots.length).toBeGreaterThan(40)
  const bad=[]
  for(const [i,x,z,y] of spots){
    await page.evaluate(([x,z,y])=>window.bellweather.stand(x,z,0,y),[x,z,y]);await page.keyboard.press('m')
    bad.push(...await page.evaluate(at=>{
      const over=(a,b)=>[Math.min(a.right,b.right)-Math.max(a.left,b.left),Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top)],names=[...document.querySelectorAll('.map span')].map(e=>[e.textContent,e.getBoundingClientRect()]),out=[]
      names.forEach(([a,A],i)=>names.slice(i+1).forEach(([b,B])=>{const [u,v]=over(A,B);if(u>1&&v>1)out.push(a+' lies on '+b+at)}))
      const me=document.querySelector('.map .me').getBoundingClientRect();for(const [a,A] of names){const [u,v]=over(A,me);if(u>3&&v>5)out.push('Pip stands on '+a+at)}
      return out
    },` at ${x.toFixed(1)}, ${z.toFixed(1)} in ${i}`))
    await page.keyboard.press('Escape')
  }
  expect(bad).toEqual([])
})

test('the town map keeps places you have not reached to itself',async({page,baseURL},info)=>{
  const g=driver(page,info)
  await seed(page,{room:12,dusk:true,done:Object.fromEntries([...chapterOne,'register','dial','ticket','seats','lamp','levers','weights','rings','name'].map(k=>[k,true]))})
  await page.goto(baseURL);await g.idle()
  // The bridge greets a first visit with a panel.
  if(await page.locator('dialog').isVisible())await page.keyboard.press('Escape')
  await g.press('Menu');await g.press('Town map')
  await expect(page.locator('.map button')).toHaveText(['The bridge','Clock tower','Post office','Front garden','Station'],{timeout:4000})
})

test('first visit: arrival screen and postcard are accessible',async({page,baseURL},info)=>{
  // Reduced motion skips the arrival, so ask for full motion here. The ride lasts
  // a few seconds, so start as soon as the document is parsed and audit only it.
  await page.emulateMedia({reducedMotion:'no-preference'})
  await page.goto(baseURL,{waitUntil:'domcontentloaded'})
  const skip=page.locator('#skip')
  await expect(skip).toBeVisible()
  // The button must read as a button, not inherit the light overlay text.
  const [fg,bg]=await skip.evaluate(e=>{const s=getComputedStyle(e);return [s.color,s.backgroundColor]})
  expect(fg).not.toBe(bg)
  const audit=async(mode,scope)=>{
    let axe=new AxeBuilder({page}).withTags(['wcag2a','wcag2aa']).exclude('#world')
    if(scope)axe=axe.include(scope)
    const {violations}=await axe.analyze()
    expect(violations.map(v=>v.id+': '+v.nodes.map(n=>n.target.join(' ')).join(', ')),mode).toEqual([])
  }
  await audit('arrival','#arrival')
  // Skip the ride if it is still going; either way the postcard opens.
  await skip.click({force:true,timeout:2000}).catch(()=>{})
  await expect(page.locator('dialog')).toBeVisible()
  // Let the panel finish fading in, or axe measures half-transparent text.
  await page.locator('dialog').evaluate(d=>Promise.all(d.getAnimations({subtree:true}).map(a=>a.finished)))
  await audit('postcard')
})
