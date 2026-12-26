import {test,expect,seed,driver,before,been,serve} from './helpers.js'
import {fine,late,stand} from '../../games/fairweather/station-rules.js'

// Nothing a player does by accident may cost them their place: a double tap, a second tab, a reload in the middle of a story,
// a browser with no room left, or a graphics card that gives up.
const once=test.extend({page:async({page},use,info)=>{test.skip(info.project.name!=='laptop','this does not depend on the screen');await use(page)}})
const stored=page=>page.evaluate(()=>JSON.parse(localStorage.getItem('fairweather-1')))
const start=async(page,info,state)=>{await seed(page,state);await page.goto('');const g=driver(page,info);await g.idle();return g}
// Two taps in one place, as fast as a finger makes them, once the page is ready for the first.
const twice=async(g,page,name)=>{
  const {x,y,width,height}=await page.locator('dialog').getByRole('button',{name}).first().boundingBox(),at=[x+width/2,y+height/2]
  await page.waitForFunction(()=>!document.querySelector('[data-new]'))
  if(g.mobile){await page.touchscreen.tap(...at);await page.touchscreen.tap(...at)}else await page.mouse.dblclick(...at)
  await g.idle()
}
// Four moves are left until the door to the valley opens, and a story comes with that.
const almost={room:1,done:before('fine'),pieces:{fine:[1,1,1,0,1,0,0]},seen:been(0,1)}

test('a double tap does not start the game again',async({page},info)=>{
  const g=await start(page,info,almost),dlg=page.locator('dialog')
  await g.press('Menu');await twice(g,page,/^Start again/);await expect(dlg).toContainText('Keep my progress');expect(Object.keys((await stored(page)).done)).toEqual(['late','stand'])
})

test('a double tap turns one page of a story only',async({page},info)=>{
  const g=await start(page,info,{room:1,done:{},seen:been(1)}),dlg=page.locator('dialog');await g.look('Brass machine');await g.play('late',late.steps);await g.skip();await expect(dlg).toBeVisible()
  const first=await dlg.innerText();await twice(g,page,/./);const second=await dlg.innerText();expect(second).not.toBe(first)
  // A key that is held down turns none.
  await page.evaluate(()=>{for(let i=0;i<9;i++)document.activeElement.dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',repeat:true,bubbles:true,cancelable:true}))})
  expect(await dlg.innerText()).toBe(second)
})

once('a story cut short by a reload is told again, and once read it stays read',async({page},info)=>{
  const g=await start(page,info,almost),dlg=page.locator('dialog');await g.play('fine',fine.steps.slice(2));await g.skip();await expect(dlg).toBeVisible()
  const title=await dlg.locator('h2').innerText();expect((await stored(page)).done.fine).toBe(true);await page.reload();await g.idle();await g.skip().catch(()=>{})
  await expect(dlg.locator('h2')).toHaveText(title)
  // Escape does what the last button of a page does, so it can take nothing of the story away.
  for(let n=0;n<9&&await dlg.isVisible();n++){await page.keyboard.press('Escape');await g.idle()}
  await page.reload();await g.idle();await expect(dlg).toBeHidden()
})

once('the older of two tabs never writes over the newer game',async({page,context},info)=>{
  await start(page,info,{room:1,done:{},seen:been(1)});const newer=await context.newPage(),url=page.url()
  await serve(newer,url);await newer.addInitScript(()=>{window.__FW_TEST__=true;window.__BW_TEST__=true;window.__FW_DOTS__=90000});await newer.goto(url)
  const n=driver(newer,info);await n.idle();await n.look('Brass machine');await n.tiles(...late.steps);await n.out();expect((await stored(newer)).done.late).toBe(true)
  // The first tab turns its head, which it would like to save. A touch brings it up to date.
  await page.bringToFront();await page.keyboard.press('e');await driver(page,info).idle();expect((await stored(page)).done.late).toBe(true)
  await page.mouse.click(20,300);await expect.poll(()=>page.evaluate(()=>window.fairweather?.save().done.late).catch(()=>false)).toBe(true)
  await newer.close()
})

once('the game goes on when the browser has no room to save, and says so',async({page},info)=>{
  const g=await start(page,info,{room:1,done:before('stand')})
  await page.evaluate(()=>{Storage.prototype.setItem=()=>{throw new DOMException('full','QuotaExceededError')}})
  await g.look('Umbrella stand');await g.play('stand',stand.steps);expect((await g.save()).done.stand).toBe(true)
  // It waits until the story has been told.
  expect(await g.told(async()=>{for(let n=0;n<9&&!await page.locator('#message').isVisible();n++){if(await page.locator('dialog[open]').isVisible())await page.keyboard.press('Escape');await page.waitForTimeout(400)}})).toContain('not letting the game save')
  await g.out();await g.press('Menu');await expect(page.locator('dialog')).toContainText('Keep this tab open')
})

once('words in a save are never run as part of the page',async({page},info)=>{
  const evil='<img src=x onerror="window.ran=1">',g=await start(page,info,{room:1,done:before('fine'),notes:{late:[evil,evil],ledger:[evil,evil],pane:[evil,evil],[evil]:[evil,evil]},hinted:evil,telling:evil,strays:{[evil]:true}})
  await g.press('Notebook');await g.idle();await page.keyboard.press('Escape');await g.press('Map');await page.keyboard.press('Escape');await g.look('Ledger')
  expect(await page.evaluate(()=>window.ran)).toBeUndefined()
})

test('a finger let go behind a page does nothing',async({page},info)=>{
  const g=await start(page,info,{room:1,done:before('stand'),seen:been(1)})
  const {x,y}=await g.seek('Umbrella stand')
  await page.evaluate(([type,x,y])=>{
    const canvas=document.querySelector('canvas'),fire=name=>canvas.dispatchEvent(new PointerEvent(name,{pointerId:1,pointerType:type,isPrimary:true,bubbles:true,clientX:x,clientY:y,buttons:name==='pointerup'?0:1}))
    canvas.setPointerCapture=()=>{};fire('pointerdown');window.dispatchEvent(new KeyboardEvent('keydown',{key:'j',bubbles:true}));fire('pointerup')
  },[g.mobile?'touch':'mouse',x,y])
  await expect(page.locator('dialog')).toBeVisible();await g.idle();expect(await g.where()).toMatchObject({view:'',focus:''})
})

const failing=(name,run)=>once(name,{annotation:{type:'may fail to draw'}},run)
failing('when nothing helps the page says so, and offers to start again',async({page},info)=>{
  const kept=()=>page.evaluate(()=>['fairweather-1','fairweather-1-before'].map(k=>JSON.parse(localStorage.getItem(k))?.done.late))
  await seed(page,{room:1,done:before('fine'),pieces:{fine:[1,1,1,0,1,0,0]}});await page.addInitScript(()=>{CanvasRenderingContext2D.prototype.fillText=()=>{throw Error('no letters today')}});await page.goto('')
  const alert=page.getByRole('alert'),again=async name=>{await page.getByRole('button',{name}).click();await page.waitForLoadState();await expect(alert).toContainText('cannot go on')}
  await expect(alert).toContainText('cannot go on');await expect(alert).toBeInViewport({ratio:1});expect(await kept()).toEqual([true,true])
  await again('Try again');expect(await kept()).toEqual([true,true]);expect(await page.evaluate(()=>JSON.parse(localStorage.getItem('fairweather-1-before')).pieces.fine)).toEqual([1,1,1,0,1,0,0])
  // Starting again needs a tap of its own, and the old game is still there under its second name.
  await again('Start from the beginning');expect(await kept()).toEqual([undefined,true])
})
failing('a graphics card that refuses is told apart from a damaged save',async({page})=>{
  await seed(page,{room:1,done:before('fine'),pieces:{fine:[1,1,1,0,1,0,0]}});await page.addInitScript(()=>{WebGL2RenderingContext.prototype.getProgramParameter=()=>false});await page.goto('')
  await expect(page.getByRole('alert')).toContainText('WebGL 2');expect((await stored(page)).pieces.fine).toEqual([1,1,1,0,1,0,0]);expect(await page.evaluate(()=>localStorage.getItem('fairweather-1-before'))).toBeNull()
})

once('a drawing that is lost comes back, or the page opens again',async({page},info)=>{
  const lose=back=>page.evaluate(back=>{const kill=window.kill=document.querySelector('canvas').getContext('webgl2').getExtension('WEBGL_lose_context');window.old=true;kill.loseContext();if(back)setTimeout(()=>kill.restoreContext(),200)},back)
  const g=await start(page,info,{room:1,done:{},seen:been(1)});await lose(true);await page.waitForTimeout(600);await g.idle()
  await g.look('Brass machine');await g.tiles(...late.steps);await g.out();expect(await page.evaluate(()=>window.old)).toBe(true);await lose(false)
  await expect.poll(()=>page.evaluate(()=>window.old||window.fairweather?.idle()!==true).catch(()=>true),{message:'opens again',timeout:60000}).toBe(false)
  expect((await g.save()).done.late).toBe(true)
})

once('a window without a height does no harm, and the page runs nothing but the game',async({page},info)=>{
  const g=await start(page,info,{room:1,done:before('stand'),seen:been(1)})
  for(const h of [0,900]){await page.evaluate(h=>{Object.defineProperty(window,'innerHeight',{configurable:true,get:()=>h});dispatchEvent(new Event('resize'))},h);await page.waitForTimeout(150);await g.idle()}
  await g.look('Umbrella stand');expect((await g.where()).view).toBe('stand')
  if(!await page.locator('meta[http-equiv="Content-Security-Policy"]').count())return
  expect(await page.evaluate(async()=>{
    const ran=[];window.slip=how=>ran.push(how)
    const box=document.createElement('div');box.innerHTML='<img src="data:," onerror="slip(\'handler\')">';document.body.append(box)
    const script=document.createElement('script');script.textContent='slip("script")';document.body.append(script)
    try{await fetch(location.href);ran.push('fetch')}catch{/* That is how it should be. */}
    const picture=new Image;await new Promise(end=>{picture.onload=()=>{ran.push('picture');end()};picture.onerror=end;picture.src=location.origin+'/cover.jpg'})
    return ran
  })).toEqual([])
})

// The screen counts from when it began with a picture. That can be a little before the page has drawn its first one, and the ride into a new game starts with that.
test('the ride into a new game begins at its beginning',async({page})=>{
  await page.emulateMedia({reducedMotion:'no-preference'})
  await page.addInitScript(()=>{
    localStorage.setItem('quiet','yes')
    const next=window.requestAnimationFrame.bind(window);let n=0;window.requestAnimationFrame=f=>{const asked=performance.now();return next(t=>f(n++<3?asked-5:t))}
  })
  // An error in any picture fails this, as in every other test. Building the valley can take a while without a graphics card.
  await page.goto('');await expect.poll(()=>page.evaluate(()=>document.body.classList.contains('cinema')),{timeout:135000}).toBe(true);await page.waitForTimeout(1500)
})
