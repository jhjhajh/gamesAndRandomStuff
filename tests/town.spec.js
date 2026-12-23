import {test,expect,driver,seed,chapterOne} from './helpers.js'
import {J} from '../games/bellweather/chapters.js'

// Getting about in the open air: with the keys, with a thumb and by tapping.
const part2=Object.fromEntries([...chapterOne,'register','dial',...J.ids.slice(0,J.ids.indexOf('sorting'))].map(id=>[id,true]))
const stand=(page,...spot)=>page.evaluate(s=>window.bellweather.stand(...s),spot)
const at=page=>page.evaluate(()=>window.bellweather.pip.at.toArray())
const far=([a,,b],[c,,d])=>Math.hypot(a-c,b-d)
// Tap whatever makes this sound when it is poked.
async function tap(page,g,sound){
  const spot=await page.evaluate(s=>{const is=(x,y)=>document.elementFromPoint(x,y)?.id==='world'&&!window.bellweather.means(x,y)&&(window.bellweather.pokes(x,y)||'').startsWith(s);for(let y=90;y<innerHeight-90;y+=6)for(let x=6;x<innerWidth;x+=6)if(is(x,y)&&is(x+3,y+3))return [x+2,y+2]},sound)
  expect(spot,'something in sight that says '+sound).toBeTruthy();await g.at(...spot);await g.idle()
}

test('the keys walk, turn the view and use what is in front of Pip',async({page,baseURL},info)=>{
  test.skip(info.project.name!=='laptop','the keyboard is for desktop')
  const g=driver(page,info)
  await seed(page,{room:0,done:{}});await page.goto(baseURL);await g.idle()
  // On the lane by the garden Pip looks north, which is away from the camera.
  for(const [key,dx,dz] of [['w',0,-1],['s',0,1],['d',1,0],['a',-1,0],['ArrowUp',0,-1]]){
    await stand(page,-24.5,14.4,Math.PI);await g.idle();const from=await at(page)
    await page.keyboard.down(key);await expect.poll(async()=>far(from,await at(page)),{message:key+' walks'}).toBeGreaterThan(.8);await page.keyboard.up(key);await g.idle()
    const to=await at(page),along=(to[0]-from[0])*dx+(to[2]-from[2])*dz
    expect(along/far(from,to),key+' goes the right way').toBeGreaterThan(.8)
  }
  const before=await page.evaluate(()=>window.bellweather.pip.az);await page.keyboard.press('e');await g.idle()
  expect(Math.abs(await page.evaluate(()=>window.bellweather.pip.az)-before)).toBeGreaterThan(.3)
  // One key uses whatever is nearest. Here that is the postbox.
  await page.evaluate(()=>window.bellweather.face('Postbox',0));await g.idle()
  await page.keyboard.down('w');await page.waitForTimeout(120);await page.keyboard.up('w');await g.idle()
  await expect(page.locator('#use')).toBeVisible();await page.keyboard.press(' ');await g.idle()
  expect((await g.where()).view).toBe('mail')
})

test('a thumb on the ring walks, and the button beside it uses things',async({page,baseURL},info)=>{
  test.skip(info.project.name!=='phone','the ring is for touch screens')
  const g=driver(page,info)
  await seed(page,{room:0,done:{}});await page.goto(baseURL);await g.idle()
  const push=async(dx,dy,until)=>{
    const {x,y,width,height}=await page.locator('#stick').boundingBox(),mid=[x+width/2,y+height/2]
    const fire=(name,[clientX,clientY])=>page.locator('#stick').dispatchEvent(name,{pointerId:7,pointerType:'touch',isPrimary:true,bubbles:true,clientX,clientY})
    await page.evaluate(()=>{document.querySelector('#stick').setPointerCapture=()=>{}})
    await fire('pointerdown',mid);await fire('pointermove',[mid[0]+dx*width/2,mid[1]+dy*height/2]);await until();await fire('pointerup',mid);await g.idle()
  }
  await stand(page,-24.5,14.4,Math.PI);await g.idle();let from=await at(page)
  await push(0,-.9,()=>expect.poll(async()=>far(from,await at(page)),{message:'the ring walks'}).toBeGreaterThan(.8))
  const to=await at(page);expect(to[2]-from[2]).toBeLessThan(-.6)
  // Pushed past its rim it makes Pip run.
  from=to;await push(0,2.4,async()=>{await expect.poll(()=>page.evaluate(()=>window.bellweather.pip.run)).toBe(true);await expect.poll(async()=>far(from,await at(page))).toBeGreaterThan(.8)})
  expect(await page.evaluate(()=>window.bellweather.pip.run)).toBe(false)
  await page.evaluate(()=>window.bellweather.face('Postbox',0));await g.idle()
  from=await at(page);await push(0,-.5,()=>expect.poll(async()=>far(from,await at(page))).toBeGreaterThan(.05))
  await page.locator('#use').tap();await g.idle()
  expect((await g.where()).view).toBe('mail')
})

test('what is further off is walked up to before it answers',async({page,baseURL},info)=>{
  const g=driver(page,info)
  await seed(page,{room:0,done:part2});await page.goto(baseURL);await g.idle()
  await page.evaluate(()=>{const {x,z}=window.bellweather.world.town.pets[0].position;window.bellweather.stand(x+2.2,z+6.4,Math.atan2(-2.2,-6.4))});await g.idle()
  // Somewhere in the picture there is a sheep.
  const from=await at(page);await tap(page,g,'baa')
  await expect(page.locator('#message')).toContainText(/grass|yesterday|Edda|five/)
  expect(far(from,await at(page))).toBeGreaterThan(1.5)
})

test('the gate on the footbridge opens from the far side and stays open',async({page,baseURL},info)=>{
  const g=driver(page,info)
  await seed(page,{room:0,done:part2});await page.goto(baseURL);await g.idle()
  const gate=await page.evaluate(()=>{const {x,z,y}=window.bellweather.world.town.wicket;return [x,z,y]}),[x,z,y]=gate
  const through=()=>page.evaluate(([x,z,y])=>window.bellweather.world.floor.stand(x,z,y+.3)!==null,gate)
  await stand(page,x,z+1.2,Math.PI,y+.3);await g.idle();expect((await g.save()).bolt).toBeFalsy();expect(await through(),'bolted').toBe(false)
  await tap(page,g,'wood');await expect(page.locator('#message')).toContainText('bolted from the other side')
  await stand(page,x,z-4,0,y+.3);await g.idle();await tap(page,g,'wood')
  await expect(page.locator('#message')).toContainText('slide the bolt back')
  expect((await g.save()).bolt).toBe(true);expect(await through(),'open').toBe(true)
  await page.reload();await g.idle();expect(await through(),'open after a reload').toBe(true)
})

test('without WebGL 2 the page says so',async({page,baseURL})=>{
  await page.addInitScript(()=>{const get=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(kind,...rest){return kind==='webgl2'?null:get.call(this,kind,...rest)}})
  await page.goto(baseURL)
  await expect(page.getByRole('alert')).toContainText('WebGL 2')
})
