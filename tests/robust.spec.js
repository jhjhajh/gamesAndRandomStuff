import {test,expect,driver,seed,chapterOne,serve,eyes} from './helpers.js'
import {puzzles,story} from './answers.js'

// Nothing a player does by accident may cost them their place: a double tap,
// a second tab, a reload in the middle of a story, a browser with no room left.
const done=(...ids)=>Object.fromEntries(ids.map(k=>[k,true]))
const upTo=id=>done(...story.slice(0,story.indexOf(id)))
const solve=async(g,id)=>{const [name,,taps]=puzzles[id];await g.press(name);await g.hit(...taps)}
const stored=page=>page.evaluate(()=>JSON.parse(localStorage.getItem('bellweather-1')))
// Two taps in one place, as fast as a finger makes them, once the page is ready for the first.
const twice=async(g,page,name)=>{
  const {x,y,width,height}=await page.getByRole('dialog').getByRole('button',{name}).boundingBox(),at=[x+width/2,y+height/2]
  await page.waitForFunction(()=>!document.querySelector('[data-new]'))
  if(g.mobile){await page.touchscreen.tap(...at);await page.touchscreen.tap(...at)}else await page.mouse.dblclick(...at)
  await g.idle()
}

test('a double tap does not start the game again',async({page,baseURL},info)=>{
  const g=driver(page,info)
  await seed(page,{room:1,done:upTo('pipes'),items:['Reel']})
  await page.goto(baseURL);await g.idle()
  await g.press('Menu')
  await twice(g,page,/^Start again/)
  await expect(page.getByRole('dialog')).toContainText('Keep my progress')
  expect(Object.keys((await stored(page)).done)).toContain('photos')
})

test('a double tap turns one page of a story, and a held key turns none',async({page,baseURL},info)=>{
  const g=driver(page,info),dlg=page.getByRole('dialog')
  await seed(page,{room:7,done:done(...chapterOne),dusk:true})
  await page.goto(baseURL);await g.idle()
  await g.press('Model town')
  await page.getByRole('button',{name:'Hear the recording again'}).click()
  await expect(dlg).toContainText('The missing day')
  await twice(g,page,/./)
  await expect(dlg.getByRole('heading')).not.toHaveText(/The missing day|Chapter I complete/)
  const title=await dlg.getByRole('heading').textContent()
  await page.evaluate(()=>{for(let i=0;i<9;i++)document.activeElement.dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',repeat:true,bubbles:true,cancelable:true}))})
  await expect(dlg.getByRole('heading')).toHaveText(title)
})

test('the older of two tabs never writes over the newer game',async({page,baseURL,context},info)=>{
  test.skip(info.project.name!=='laptop','what is saved does not depend on the screen')
  await seed(page,{room:1,done:done('mail','enter')})
  await page.goto(baseURL);await driver(page,info).idle()
  const newer=await context.newPage()
  await serve(newer,baseURL)
  await newer.addInitScript(()=>{window.__BW_TEST__=true})
  await newer.goto(baseURL);const n=driver(newer,info);await n.idle()
  await solve(n,'photos')
  expect((await stored(newer)).done.photos).toBe(true)
  // The first tab turns its room, which it would like to save.
  await page.bringToFront()
  await page.keyboard.press('e')
  await driver(page,info).idle()
  expect((await stored(page)).done.photos).toBe(true)
  // Touching it brings it up to date.
  await page.mouse.click(20,300)
  await expect.poll(()=>page.evaluate(()=>window.bellweather?.save().done.photos).catch(()=>false)).toBe(true)
})

test('the game goes on when the browser has no room to save',async({page,baseURL},info)=>{
  const g=driver(page,info)
  await seed(page,{room:1,done:done('mail','enter')})
  await page.goto(baseURL);await g.idle()
  await page.evaluate(()=>{Storage.prototype.setItem=()=>{throw new DOMException('full','QuotaExceededError')}})
  await solve(g,'photos')
  await expect(g.status()).toContainText('not letting the game save')
  expect((await g.save()).done.photos).toBe(true)
  await g.idle();await g.press('Menu')
  await expect(page.getByRole('dialog')).toContainText('Keep this tab open')
})

// Escape does what the last button of a page does, and so does a tap beside it. Putting a page away early would take the rest of the story with it.
for(const [id,room,pages,how] of [['final',7,3,'Escape'],['calendar',18,5,'Escape'],['final',7,3,'A tap beside it'],['calendar',18,5,'A tap beside it']])
  test(how+' turns the pages of a story and drops none of them: '+id,async({page,baseURL},info)=>{
    test.skip(how==='Escape'&&info.project.name!=='laptop','phones have no Escape')
    const g=driver(page,info),dlg=page.getByRole('dialog'),read=[]
    await seed(page,{room,done:upTo(id),dusk:id!=='final',pieces:{thursday:true},seen:{[room]:true},items:['Reel']})
    await page.goto(baseURL);await g.idle()
    await solve(g,id);await expect(dlg).toBeVisible({timeout:30000})
    while(await dlg.isVisible()){
      read.push(await dlg.innerText())
      await page.waitForFunction(()=>!document.querySelector('[data-new]'))
      // A key that is held down turns one page.
      if(how==='Escape'){await page.keyboard.down('Escape');await page.keyboard.down('Escape');await page.keyboard.up('Escape')}
      else{const {x,y}=await dlg.boundingBox();await g.at(...x>200?[x/2,300]:[180,y/2])}
      await g.idle()
    }
    expect(new Set(read).size).toBe(pages);expect(read).toHaveLength(pages)
    expect((await stored(page)).telling).toBe('')
  })

for(const [id,room,words] of [['register',8,'The Register'],['dial',0,'The evening local'],['levers',12,'Tomorrow'],['stamps',13,'Next stop, the Mill']])
  test('a story cut short by a reload is told again: '+id,async({page,baseURL},info)=>{
    test.skip(info.project.name!=='laptop','what is saved does not depend on the screen')
    const g=driver(page,info),dlg=page.getByRole('dialog')
    const seen=Object.fromEntries([9,10,11,12,13].map(i=>[i,true]))
    await seed(page,{room:puzzles[id][1],done:upTo(id),dusk:true,seen})
    await page.goto(baseURL);await g.idle()
    await solve(g,id)
    await expect(dlg).toBeVisible({timeout:20000})
    const title=await dlg.getByRole('heading').textContent();expect(title).toContain(words)
    await page.reload();await g.idle()
    await expect(dlg.getByRole('heading')).toHaveText(title)
    expect((await g.where()).room).toBe(room)
    // Once it has been read to the end it stays read.
    while(await dlg.isVisible()){await dlg.getByRole('button').first().click();await g.idle()}
    await page.reload();await g.idle()
    await expect(dlg).toBeHidden()
  })

test('keys that are not meant for the game leave a scene alone',async({page,baseURL},info)=>{
  test.skip(info.project.name!=='laptop','keyboard play is for desktop')
  const g=driver(page,info)
  await page.emulateMedia({reducedMotion:'no-preference'})
  await seed(page,{room:8,done:upTo('dial'),dusk:true})
  await page.goto(baseURL);await g.idle()
  const [name,,taps]=puzzles.dial
  await g.press(name);await g.hit(...taps.slice(0,-1))
  const {x,y}=await page.evaluate(k=>window.bellweather.locate(k),taps.at(-1))
  // The page itself waits for the scene, and is already waiting when the last tap comes. On a slow machine the scene would end by itself between two messages.
  await page.evaluate(()=>{
    const frames=async n=>{while(n--)await new Promise(requestAnimationFrame)},on=()=>document.body.classList.contains('cinema')
    const press=(key,more)=>document.body.dispatchEvent(new KeyboardEvent('keydown',{key,bubbles:true,...more}))
    window.pressed=(async()=>{
      while(!on())await frames(1)
      press('Shift');press('AudioVolumeUp');press('Control');press('r',{ctrlKey:true});await frames(1)
      const kept=on();press('Enter');await frames(3)
      return {kept,cut:!on()}
    })()
  })
  await g.at(x,y);expect(await page.evaluate(()=>window.pressed)).toEqual({kept:true,cut:true})
  await expect(page.getByRole('dialog')).toBeVisible()
})

test('the ring keeps the keyboard after a button was used',async({page,baseURL},info)=>{
  test.skip(info.project.name!=='laptop','keyboard play is for desktop')
  const g=driver(page,info),ring=async()=>(await g.where()).cursor
  await seed(page,{room:0,done:{}})
  await page.goto(baseURL);await g.idle()
  await g.open('Postbox')
  await page.keyboard.press('ArrowRight');await page.keyboard.press('Enter');await g.idle()
  expect((await g.save()).pieces.mail).toHaveLength(1)
  await page.locator('#undo').focus();await page.keyboard.press('Enter');await g.idle()
  expect((await g.save()).pieces.mail).toHaveLength(0)
  await page.keyboard.press('ArrowRight')
  expect(await ring()).toMatch(/^tile/)
  await page.keyboard.press('Enter');await g.idle()
  expect((await g.save()).pieces.mail).toHaveLength(1)
})

test('leaving a puzzle puts down what was being carried',async({page,baseURL},info)=>{
  const g=driver(page,info)
  await seed(page,{room:1,done:done('mail','enter')})
  await page.goto(baseURL);await g.idle()
  // Where the room's outline is on the screen, which changes when the room is turned. Through Pip's own eyes it is the way Pip looks, once Pip has turned to the album.
  const outline=()=>page.evaluate(()=>{const {frame,pip,where}=window.bellweather;return where().eyes?[pip.az,pip.pitch]:frame().map(Math.round)})
  let stood=await outline()
  await g.press('Family album');if(eyes)stood=await outline()
  const hung=(await g.save()).pieces.photos,[a,b]=await page.evaluate(()=>['tile0','tile2'].map(k=>window.bellweather.locate(k)))
  await page.evaluate(async([a,b,type])=>{
    const canvas=document.querySelector('canvas'),fire=(name,{x,y})=>canvas.dispatchEvent(new PointerEvent(name,{pointerId:1,pointerType:type,isPrimary:true,bubbles:true,clientX:x,clientY:y,buttons:name==='pointerup'?0:1}))
    canvas.setPointerCapture=()=>{}
    fire('pointerdown',a);for(let i=1;i<=6;i++){fire('pointermove',{x:a.x+(b.x-a.x)*i/6,y:a.y+(b.y-a.y)*i/6});await new Promise(requestAnimationFrame)}
    window.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true}))
    fire('pointermove',{x:b.x+260,y:b.y});fire('pointerup',{x:b.x+260,y:b.y})
  },[a,b,g.mobile?'touch':'mouse'])
  await g.idle()
  expect((await g.where()).view).toBe('')
  expect((await g.save()).pieces.photos).toEqual(hung)
  expect(await outline()).toEqual(stood)
})

test('a finger let go behind a page does nothing',async({page,baseURL},info)=>{
  const g=driver(page,info)
  await seed(page,{room:0,done:{}})
  await page.goto(baseURL);await g.idle()
  await page.evaluate(type=>{
    const canvas=document.querySelector('canvas'),{x,y}=window.bellweather.find('Postbox'),fire=name=>canvas.dispatchEvent(new PointerEvent(name,{pointerId:1,pointerType:type,isPrimary:true,bubbles:true,clientX:x,clientY:y,buttons:name==='pointerup'?0:1}))
    canvas.setPointerCapture=()=>{}
    fire('pointerdown');window.dispatchEvent(new KeyboardEvent('keydown',{key:'j',bubbles:true}));fire('pointerup')
  },g.mobile?'touch':'mouse')
  await expect(page.getByRole('dialog')).toBeVisible()
  await g.idle()
  expect(await g.where()).toMatchObject({view:'',focus:''})
})

test('a clue keeps its name after a reload',async({page,baseURL},info)=>{
  test.skip(info.project.name!=='laptop','what is saved does not depend on the screen')
  const g=driver(page,info)
  await seed(page,{room:4,done:upTo('light'),items:['Reel','Bulb','Prism']})
  await page.goto(baseURL);await g.idle()
  await solve(g,'light')
  const book=async()=>{await g.press('Clue book');const t=await page.getByRole('dialog').innerText();await page.keyboard.press('Escape');return t}
  const before=await book();expect(before).toContain('Illuminated ledger')
  await page.reload();await g.idle()
  expect(await book()).toBe(before)
})

test('words in a save are never run as part of the page',async({page,baseURL},info)=>{
  test.skip(info.project.name!=='laptop','what is saved does not depend on the screen')
  const g=driver(page,info),evil='<img src=x onerror="window.ran=1">'
  await seed(page,{room:4,done:upTo('light'),items:['Prism',evil],notes:{light:[evil,evil],film:[evil,evil],recipe:[evil,evil],[evil]:[evil,evil]}})
  await page.goto(baseURL);await g.idle()
  await g.press('Clue book');await g.idle()
  await page.keyboard.press('Escape');await g.press('Mirror');await g.idle()
  expect(await page.evaluate(()=>window.ran)).toBeUndefined()
})

for(const [name,more] of [['photographs that do not exist',{room:1,done:done('mail','enter'),pieces:{photos:[4,5,6,7]}}],['a stop off the map',{room:2,done:upTo('train'),pieces:{train:[0,39]}}],['no stops at all',{room:2,done:upTo('train'),pieces:{train:[]}}],['passengers nobody knows',{room:10,done:upTo('seats'),pieces:{seats:[9,9,9,9,9]}}]])
  // The first drawing fails, which is what makes the game put the puzzle away.
  test('a save with '+name+' opens, and keeps what was solved',{annotation:{type:'may fail to draw'}},async({page,baseURL},info)=>{
    test.skip(info.project.name!=='laptop','what is saved does not depend on the screen')
    const g=driver(page,info)
    await seed(page,{seen:{9:true,10:true},dusk:true,...more})
    await page.goto(baseURL)
    await expect.poll(async()=>page.evaluate(()=>window.bellweather?.idle()).catch(()=>false)).toBe(true)
    const s=await g.save()
    expect(s.room).toBe(more.room);expect(s.done).toEqual(more.done)
    // If something had to be put away, the save as it was is still there under a second name.
    const [tried,before]=await page.evaluate(()=>[sessionStorage.getItem('rescued'),JSON.parse(localStorage.getItem('bellweather-1-before'))])
    if(tried)expect(before.pieces).toEqual(more.pieces)
  })

test('when nothing helps the page says so, and offers to start again',{annotation:{type:'may fail to draw'}},async({page,baseURL},info)=>{
  const g=driver(page,info),kept=()=>page.evaluate(()=>['bellweather-1','bellweather-1-before'].map(k=>JSON.parse(localStorage.getItem(k))?.done.mail))
  await seed(page,{room:1,done:done('mail','enter'),pieces:{photos:[3,1,0,2]}})
  await page.addInitScript(()=>{CanvasRenderingContext2D.prototype.fillText=()=>{throw Error('no letters today')}})
  await page.goto(baseURL)
  await expect(page.getByRole('alert')).toContainText('cannot go on');await expect(page.getByRole('alert')).toBeInViewport({ratio:1});expect(await kept()).toEqual([true,true])
  // Trying again leaves the game as it was alone, with the puzzle that was half done.
  await g.click(page.getByRole('button',{name:'Try again'}));await page.waitForLoadState();await expect(page.getByRole('alert')).toContainText('cannot go on')
  expect(await kept()).toEqual([true,true]);expect(await page.evaluate(()=>JSON.parse(localStorage.getItem('bellweather-1-before')).pieces.photos)).toEqual([3,1,0,2])
  // Starting again needs a tap of its own, and the old game is still there under its second name.
  await g.click(page.getByRole('button',{name:'Start from the beginning'}));await expect(page.getByRole('alert')).toContainText('cannot go on')
  expect(await kept()).toEqual([undefined,true])
})

test('a graphics card that refuses is told apart from a damaged save',{annotation:{type:'may fail to draw'}},async({page,baseURL},info)=>{
  test.skip(info.project.name!=='laptop','what is saved does not depend on the screen')
  await seed(page,{room:1,done:done('mail','enter'),pieces:{photos:[3,1,0,2]}})
  await page.addInitScript(()=>{WebGL2RenderingContext.prototype.getProgramParameter=()=>false})
  await page.goto(baseURL)
  await expect(page.getByRole('alert')).toContainText('WebGL 2')
  expect((await stored(page)).pieces.photos).toEqual([3,1,0,2])
  expect(await page.evaluate(()=>localStorage.getItem('bellweather-1-before'))).toBeNull()
})

test('a drawing that is lost comes back, or the page opens again',async({page,baseURL},info)=>{
  test.skip(info.project.name!=='laptop','the drawing is lost in the same way on every screen')
  const g=driver(page,info),lose=back=>page.evaluate(back=>{const kill=window.kill=document.querySelector('canvas').getContext('webgl2').getExtension('WEBGL_lose_context');window.old=true;kill.loseContext();if(back)setTimeout(()=>kill.restoreContext(),200)},back)
  await seed(page,{room:1,done:done('mail','enter')});await page.goto(baseURL);await g.idle()
  await lose(true);await page.waitForTimeout(600);await g.idle()
  await solve(g,'photos');expect((await g.save()).done.photos).toBe(true);expect(await page.evaluate(()=>window.old)).toBe(true)
  await g.idle();await lose(false)
  await expect.poll(()=>page.evaluate(()=>window.old||window.bellweather?.idle()!==true).catch(()=>true),{message:'opens again',timeout:30000}).toBe(false)
  expect((await g.save()).done.photos).toBe(true)
  // Where nothing can be saved, opening again would lose the whole game. Then it waits for the drawing, however long that takes.
  await page.evaluate(()=>{Storage.prototype.setItem=()=>{throw new DOMException('full','QuotaExceededError')};window.bellweather.visit(2)});await g.idle()
  await lose(false);await page.waitForTimeout(6000);expect(await page.evaluate(()=>window.old)).toBe(true)
  await page.evaluate(()=>window.kill.restoreContext());await page.waitForTimeout(600);await g.idle();expect((await g.where()).room).toBe(2)
})

test('a window without a height does no harm',async({page,baseURL},info)=>{
  test.skip(info.project.name!=='laptop','only a window can be that small')
  const g=driver(page,info)
  await seed(page,{room:0,done:{}});await page.goto(baseURL);await g.idle()
  const size=async h=>{await page.evaluate(h=>{Object.defineProperty(window,'innerHeight',{configurable:true,get:()=>h});dispatchEvent(new Event('resize'))},h);await page.waitForTimeout(150);await g.idle()}
  await size(0);await size(900)
  await g.press('Postbox');expect((await g.where()).view).toBe('mail')
})

test('the page runs nothing but the game, and talks to nobody',async({page,baseURL},info)=>{
  test.skip(info.project.name!=='laptop','the page is the same on every screen')
  const g=driver(page,info)
  await seed(page,{});await page.goto(baseURL);await g.idle()
  test.skip(!await page.locator('meta[http-equiv="Content-Security-Policy"]').count(),'only the packed page carries its own rules')
  const got=await page.evaluate(async()=>{
    const ran=[];window.slip=how=>ran.push(how)
    const box=document.createElement('div');box.innerHTML='<img src="data:," onerror="slip(\'handler\')">';document.body.append(box)
    const script=document.createElement('script');script.textContent='slip("script")';document.body.append(script)
    try{await fetch(location.href);ran.push('fetch')}catch{/* That is how it should be. */}
    const dress=document.createElement('style');dress.textContent='body{opacity:.5}';document.head.append(dress);if(getComputedStyle(document.body).opacity!=='1')ran.push('style')
    const picture=new Image;await new Promise(end=>{picture.onload=()=>{ran.push('picture');end()};picture.onerror=end;picture.src=location.origin+'/cover.jpg'})
    return ran
  })
  expect(got).toEqual([])
})
