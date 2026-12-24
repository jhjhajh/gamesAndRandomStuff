import {test,expect,driver,seed,chapterOne,atRest} from './helpers.js'
import {J,FIRST} from '../games/bellweather/chapters.js'

// The game can also be seen through Pip's own eyes. With EYES=1 every other test plays that way. These are about the view itself.
const order=[...chapterOne,'register','dial',...J.ids],all=ids=>Object.fromEntries(ids.map(k=>[k,true]))
const turn=(a,b)=>Math.atan2(Math.sin(a-b),Math.cos(a-b)),way=page=>page.evaluate(()=>{const {pip}=window.bellweather;return {x:pip.at.x,z:pip.at.z,to:pip.az+Math.PI,down:pip.pitch}})
const begin=async(page,baseURL,info,state,own=true)=>{
  const g=driver(page,info)
  await page.addInitScript(on=>{if(!sessionStorage.own){localStorage.setItem('eyes',on?'yes':'no');sessionStorage.own=1}},own)
  await seed(page,{room:1,done:all(order.slice(0,3)),dusk:true,...state});await page.goto(baseURL);await g.idle();return g
}

test('the eye, the V key and the menu change the view, and it stays as it was left',async({page,baseURL},info)=>{
  const g=await begin(page,baseURL,info,{done:all(order.slice(0,2))},false),eye=g.button('First person'),seen=async on=>{
    await g.idle();expect((await g.where()).eyes).toBe(on);await expect(eye).toHaveAttribute('aria-pressed',String(on))
    // Pip is only in the picture while somebody else is looking.
    const {at:[x,y,z]}=await page.evaluate(()=>window.bellweather.camera()),p=await way(page)
    expect(Math.hypot(x-p.x,z-p.z)<.1&&y>1.4&&y<2.1).toBe(on)
  }
  await seen(false);await g.click(eye);await expect(g.status()).toContainText('through Pip’s eyes');await seen(true)
  await page.reload();await g.idle();await seen(true)
  if(g.mobile){await g.press('Menu');await g.press(/^See through Pip’s eyes On/)}else await page.keyboard.press('v')
  await seen(false);await page.reload();await g.idle();await seen(false)
  // It can be changed in front of a puzzle as well, and the puzzle stays open.
  await g.open('Family album');expect((await g.where()).view).toBe('photos')
  await g.press('First person');expect(await g.where()).toMatchObject({view:'photos',eyes:true})
  await g.press('Back');await seen(true)
})

test('the place goes along with the finger while Pip looks round',async({page,baseURL},info)=>{
  test.skip(...atRest)
  const g=await begin(page,baseURL,info),{width:w,height:h}=page.viewportSize(),from=await way(page)
  // A point on the wall, straight ahead of Pip.
  const wall=[from.x+Math.sin(from.to)*3,1.8,from.z+Math.cos(from.to)*3],at=()=>page.evaluate(p=>window.bellweather.spot(...p),wall)
  // It goes the same way, and somewhat further. Otherwise it would take many strokes to turn round.
  for(const [dx,dy] of [[-.15,0],[.15,.1],[.1,-.1]]){
    const [x,y]=await at();await g.drag([w/2,h/2],[w/2+dx*w,h/2+dy*h]);const [a,b]=await at()
    for(const [went,finger] of [[a-x,dx*w],[b-y,dy*h]])if(finger){expect(went/finger).toBeGreaterThan(.9);expect(went/finger).toBeLessThan(3)}
  }
  const now=await way(page);expect([now.x,now.z],'looking is not walking').toEqual([from.x,from.z])
  // Straight up and straight down is as far as a neck goes.
  for(const [dy,down] of [[1,-1],[-1,1]]){for(let i=0;i<6;i++)await g.drag([w/2,h/2-dy*h*.3],[w/2,h/2+dy*h*.3]);expect((await way(page)).down*down).toBeGreaterThan(1);expect((await way(page)).down*down).toBeLessThan(1.2)}
})

test('forward is wherever Pip looks',async({page,baseURL},info)=>{
  const g=await begin(page,baseURL,info),r=g.mobile&&await page.locator('#stick').boundingBox()
  const ahead=async()=>{
    const a=await way(page)
    if(g.mobile)await g.walk(.7,async()=>{await page.evaluate(([x,y])=>{const o={pointerId:7,pointerType:'touch',isPrimary:true,bubbles:true},s=document.querySelector('#stick');s.setPointerCapture=()=>{};s.dispatchEvent(new PointerEvent('pointerdown',{...o,clientX:x,clientY:y,buttons:1}));s.dispatchEvent(new PointerEvent('pointermove',{...o,clientX:x,clientY:y-50,buttons:1}))},[r.x+r.width/2,r.y+r.height/2])},()=>page.evaluate(()=>document.querySelector('#stick').dispatchEvent(new PointerEvent('pointerup',{pointerId:7,pointerType:'touch',bubbles:true}))))
    else await g.walk(.7,()=>page.keyboard.down('w'),()=>page.keyboard.up('w'))
    const b=await way(page);expect(Math.hypot(b.x-a.x,b.z-a.z)).toBeGreaterThan(.5)
    expect(Math.abs(turn(Math.atan2(b.x-a.x,b.z-a.z),a.to)),'Pip walks the way Pip looks').toBeLessThan(.12);expect(Math.abs(turn(b.to,a.to))).toBeLessThan(.02)
  }
  for(const to of [3.1,-1.57]){await page.evaluate(a=>{const {pip}=window.bellweather;pip.put(pip.floor,0,.6,a);pip.az=a+Math.PI;window.dispatchEvent(new Event('resize'))},to);await g.idle();await ahead()}
})

test('the head turns with the keyboard',async({page,baseURL},info)=>{
  test.skip(info.project.name!=='laptop','keyboard play is for desktop')
  const g=await begin(page,baseURL,info)
  for(const [key,by] of [['e',-1],['q',1]]){const a=await way(page);await page.keyboard.press(key);await g.idle();expect(turn((await way(page)).to,a.to)*by,key).toBeGreaterThan(.2)}
  // The arrows turn for as long as they are held.
  for(const [key,by] of [['ArrowRight',-1],['ArrowLeft',1]]){const a=await way(page);await page.keyboard.down(key);await expect.poll(async()=>turn((await way(page)).to,a.to)*by,{message:key}).toBeGreaterThan(.2);await page.keyboard.up(key);await g.idle()}
  // Whatever is behind Pip can be got to with Tab all the same.
  await page.evaluate(()=>{const {pip}=window.bellweather;pip.az+=Math.PI;window.dispatchEvent(new Event('resize'))});await g.idle()
  const album=g.button(/^Family album/);await album.focus();await expect(album).toHaveCSS('opacity','1');await page.keyboard.press('Enter');await g.idle();expect((await g.where()).focus).toBe('photos')
})

test('what a hint points at waits at the edge, on the side to turn to',async({page,baseURL},info)=>{
  const g=await begin(page,baseURL,info,{room:3,done:all(order.slice(0,3))})
  await page.evaluate(()=>{const {pip}=window.bellweather;pip.put(pip.floor,2.4,2.6,2.4);pip.az=2.4+Math.PI;window.dispatchEvent(new Event('resize'))});await g.idle()
  await g.press('Hint');await g.press('Where is that?');await g.press('Close').catch(()=>{});await g.idle()
  const mark=page.locator('#destinations [data-important=true]:not([hidden])');await expect(mark).toHaveCount(1);await expect(mark).toHaveAttribute('data-side',/left|right/)
  const box=await mark.boundingBox(),{width:w}=page.viewportSize();expect(box.x).toBeGreaterThanOrEqual(0);expect(box.x+box.width).toBeLessThanOrEqual(w+1)
})

// Rooms used to be looked into from outside. From inside there has to be something in every direction, or the page shows behind the picture.
// The carriage has an open doorway at each end, and the dome of the lighthouse has a round hole for the telescope.
const open=[10,16],roofed=J.rooms.map((_,i)=>i+FIRST).filter(i=>![9,12,14,15,18,...open].includes(i))
for(const [part,rooms] of [['the house',[1,2,3,4]],['upstairs',[5,6,7,8]],['the town',roofed]])test('every room is closed all round · '+part,async({page,baseURL},info)=>{
  test.skip(info.project.name!=='laptop','the walls are the same on every screen')
  const g=await begin(page,baseURL,info,{done:all(order),seen:Object.fromEntries(J.rooms.map((_,i)=>[i+FIRST,true]))})
  for(const room of rooms){
    expect(await page.evaluate(i=>window.bellweather.visit(i),room),'room '+room).toBe(true);await g.idle()
    for(const [x,z] of [[0,0],[2.6,2.6],[-2.6,2.6]])for(let i=0;i<6;i++){
      const to=i*Math.PI/3+.2,down=[-.9,0,.6][i%3]
      await page.evaluate(([x,z,to,down])=>{const {pip}=window.bellweather;pip.put(pip.floor,x,z,to);pip.az=to+Math.PI;pip.pitch=down;window.dispatchEvent(new Event('resize'))},[x,z,to,down]);await g.idle()
      expect(await page.evaluate(()=>window.bellweather.empty()),'room '+room+' from '+[x,z]+', looking '+Math.round(to*57.3)+'° round and '+Math.round(down*57.3)+'° down').toBeLessThan(.0002)
    }
  }
})
