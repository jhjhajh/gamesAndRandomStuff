import {test,expect,driver,seed,chapterOne} from './helpers.js'
import {J} from '../games/bellweather/chapters.js'

// Getting about in the open air: with the keys, with a thumb and by tapping.
const part2=Object.fromEntries([...chapterOne,'register','dial',...J.ids.slice(0,J.ids.indexOf('sorting'))].map(id=>[id,true]))
const stand=(page,...spot)=>page.evaluate(s=>window.bellweather.stand(...s),spot)
const at=page=>page.evaluate(()=>window.bellweather.pip.at.toArray())
const far=([a,,b],[c,,d])=>Math.hypot(a-c,b-d)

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
  await page.evaluate(()=>{const {x,z}=window.bellweather.world.town.herd[0].position;window.bellweather.stand(x+2.2,z+6.4,Math.atan2(-2.2,-6.4))});await g.idle()
  // Somewhere in the picture there is a sheep.
  const from=await at(page);await g.poke('baa',/grass|new here|Edda|five/)
  expect(far(from,await at(page))).toBeGreaterThan(1.5)
})

test('the gate on the footbridge opens from the far side and stays open',async({page,baseURL},info)=>{
  const g=driver(page,info)
  await seed(page,{room:0,done:part2});await page.goto(baseURL);await g.idle()
  const gate=await page.evaluate(()=>{const {x,z,y}=window.bellweather.world.town.wicket;return [x,z,y]}),[x,z,y]=gate
  const through=()=>page.evaluate(([x,z,y])=>window.bellweather.world.floor.stand(x,z,y+.3)!==null,gate)
  await stand(page,x,z+1.2,Math.PI,y+.3);await g.idle();expect((await g.save()).bolt).toBeFalsy();expect(await through(),'bolted').toBe(false)
  await g.poke('wood','bolted from the other side')
  await stand(page,x,z-4,0,y+.3);await g.idle();await g.poke('wood','slide the bolt back')
  expect((await g.save()).bolt).toBe(true);expect(await through(),'open').toBe(true)
  await page.reload();await g.idle();expect(await through(),'open after a reload').toBe(true)
})

test('every walk through the town comes to an end',async({page,baseURL},info)=>{
  test.skip(info.project.name!=='laptop','walking does not depend on the screen')
  const g=driver(page,info)
  await seed(page,{room:0,done:part2});await page.goto(baseURL);await g.idle()
  // From place to place, step by step but without drawing. The places are shuffled from a fixed seed.
  for(const rate of [60,24]){
    const {walks,lost}=await page.evaluate(rate=>{
      const {pip,world:{floor,pull}}=window.bellweather,lost=[],stride=pip.step;let r=20261223,now=1e7,walks=0,here=pip.at.toArray()
      const dice=()=>(r=Math.imul(r^r>>>15,1|r)+0x6d2b79f5>>>0)/2**32
      for(let tries=0;walks<120&&tries<4000;tries++){
        const a=dice()*6.28,l=4+dice()*20,X=here[0]+l*Math.sin(a),Z=here[2]+l*Math.cos(a);if(Math.abs(X)>56||Z<-70||Z>38)continue
        const [x,z]=floor.nearest(X,Z,floor.base(X,Z)+.4);if(Math.hypot(x-X,z-Z)>1.5)continue
        // Where there is no way across, Pip goes as near as the ground allows.
        pip.put(floor,here[0],here[2],0,here[1]+.2);const {left}=floor.route([pip.at.x,pip.at.z],[x,z],pip.at.y,.3,pull);if(!pip.walk(x,z,null,.3,pull))continue
        walks++;let n=0;for(;pip.busy()&&n<40*rate;n++)stride(1/rate,now+=1000/rate,pip.az,false,false)
        const at=pip.at.toArray();if(n>=40*rate||Math.hypot(at[0]-x,at[2]-z)>left+.7)lost.push([here[0],here[2],x,z,at[0],at[2]].map(v=>v.toFixed(1)).join(' '));pip.halt();here=at
      }
      return {walks,lost}
    },rate)
    expect(walks).toBe(120);expect(lost,rate+' steps a second').toEqual([])
  }
})

test('whoever comes into a room can be seen',async({page,baseURL},info)=>{
  const g=driver(page,info),done=Object.fromEntries([...chapterOne,'register','dial',...J.ids].map(id=>[id,true]))
  await seed(page,{room:1,done});await page.goto(baseURL);await g.idle()
  const ways=await page.evaluate(()=>window.bellweather.doors()),hidden=[];expect(ways.length).toBeGreaterThan(20)
  for(const [from,to] of ways){
    await page.evaluate(([a,b])=>{window.bellweather.visit(a);window.bellweather.visit(b)},[from,to]);await g.idle()
    // Stepping aside to be seen must not lead out by the same door again.
    if((await g.where()).room!==to)hidden.push(from+' to '+to+' and out again')
    else if(!await page.evaluate(()=>window.bellweather.plain()))hidden.push(from+' to '+to)
  }
  expect(hidden).toEqual([])
})

test('a tap on something in another place arrives in that place first',async({page,baseURL},info)=>{
  const g=driver(page,info),done=Object.fromEntries([...chapterOne,'register','dial',...J.ids.slice(0,J.ids.indexOf('buoys'))].map(id=>[id,true])),title=page.locator('dialog h2')
  await seed(page,{room:14,done,dusk:true,seen:{14:true}});await page.goto(baseURL);await g.idle()
  // The stakes in the channel can be seen from the meadow this side of the railway.
  await stand(page,10,-48,1.5,.5);await g.idle();expect((await g.where()).room).toBe(14)
  const {x,y}=await page.evaluate(()=>window.bellweather.find('Channel'))
  await (info.project.name==='phone'?page.touchscreen.tap(x,y):page.mouse.click(x,y))
  // The chapter opens with its story. The puzzle waits for the end of it, and then it works.
  await expect(title).toContainText('Low Water');await expect(page.locator('h1')).toHaveText('The harbour')
  await g.press('Continue');expect((await g.where()).view).toBe('');await g.press('Go down to the sand')
  await expect.poll(async()=>(await g.where()).view).toBe('buoys');await g.idle()
  const before=(await g.save()).pieces.buoys;await g.tiles(0);expect((await g.save()).pieces.buoys).not.toEqual(before)
})

test('without WebGL 2 the page says so',async({page,baseURL})=>{
  await page.addInitScript(()=>{const get=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(kind,...rest){return kind==='webgl2'?null:get.call(this,kind,...rest)}})
  await page.goto(baseURL)
  await expect(page.getByRole('alert')).toContainText('WebGL 2')
})
