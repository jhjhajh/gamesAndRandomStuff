import {test,expect,driver,seed,chapterOne,fromOutside} from './helpers.js'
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
    expect((await g.walk(.8,()=>page.keyboard.down(key),()=>page.keyboard.up(key))).gone,key+' walks').toBeGreaterThan(.75)
    const to=await at(page),along=(to[0]-from[0])*dx+(to[2]-from[2])*dz
    expect(along/far(from,to),key+' goes the right way').toBeGreaterThan(.8)
  }
  const before=await page.evaluate(()=>window.bellweather.pip.az);await page.keyboard.press('e');await g.idle()
  expect(Math.abs(await page.evaluate(()=>window.bellweather.pip.az)-before)).toBeGreaterThan(.3)
  // One key uses whatever is nearest. Here that is the postbox.
  await page.evaluate(()=>window.bellweather.face('Postbox',0));await g.idle()
  // A touch of the key, so short that Pip stays put. On a slow machine a single picture of walking leads past the postbox.
  await page.evaluate(()=>{for(const type of ['keydown','keyup'])document.body.dispatchEvent(new KeyboardEvent(type,{key:'w',bubbles:true}))})
  await expect(page.locator('#use')).toBeVisible();await page.keyboard.press(' ');await g.idle()
  expect((await g.where()).view).toBe('mail')
})

test('a thumb on the ring walks, and the button beside it uses things',async({page,baseURL},info)=>{
  test.skip(info.project.name!=='phone','the ring is for touch screens')
  const g=driver(page,info)
  await seed(page,{room:0,done:{}});await page.goto(baseURL);await g.idle()
  const ring=page.locator('#stick'),middle=async()=>{const {x,y,width,height}=await ring.boundingBox();return [x+width/2,y+height/2]}
  const fire=(name,[clientX,clientY])=>ring.dispatchEvent(name,{pointerId:7,pointerType:'touch',isPrimary:true,bubbles:true,clientX,clientY})
  await ring.evaluate(o=>{o.setPointerCapture=()=>{}})
  const push=async(dx,dy,distance)=>{
    const {width,height}=await ring.boundingBox(),mid=await middle()
    return g.walk(distance,async()=>{await fire('pointerdown',mid);await fire('pointermove',[mid[0]+dx*width/2,mid[1]+dy*height/2])},()=>fire('pointerup',mid))
  }
  await stand(page,-24.5,14.4,Math.PI);await g.idle();const from=await at(page)
  expect((await push(0,-.9,.8)).gone,'the ring walks').toBeGreaterThan(.75)
  const to=await at(page);expect(to[2]-from[2]).toBeLessThan(-.6)
  // Pushed past its rim it makes Pip run.
  const {gone,run}=await push(0,2.4,.8);expect(run).toBe(true);expect(gone).toBeGreaterThan(.75)
  expect(await page.evaluate(()=>window.bellweather.pip.run)).toBe(false)
  await page.evaluate(()=>window.bellweather.face('Postbox',0));await g.idle()
  // A thumb in the middle of the ring does not walk yet, but the button comes up.
  await fire('pointerdown',await middle());await fire('pointerup',await middle())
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
  // Walking against it says so as well.
  await page.evaluate(()=>{document.querySelector('#message').textContent=''});await stand(page,x,z+1.9,Math.PI,y+.3);await g.idle()
  await page.keyboard.down('ArrowUp');await expect(g.status()).toContainText('The gate is bolted from the other side');await page.keyboard.up('ArrowUp');await g.idle();expect((await at(page))[2]).toBeGreaterThan(z)
  await stand(page,x,z-4,0,y+.3);await g.idle();await g.poke('wood','slide the bolt back')
  expect((await g.save()).bolt).toBe(true);expect(await through(),'open').toBe(true)
  await page.reload();await g.idle();expect(await through(),'open after a reload').toBe(true)
})

test('every walk through the town comes to an end',async({page,baseURL},info)=>{
  test.skip(info.project.name!=='laptop','walking does not depend on the screen')
  const g=driver(page,info)
  // With reduced motion a tapped walk is a jump, so this asks for the real thing.
  await page.emulateMedia({reducedMotion:'no-preference'})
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

// The harbour changes three times in Chapter V, and its stones and steps are the hardest ground to walk on.
for(const next of ['buoys','stars'])test('everything out of doors can be walked up to, before '+next,async({page,baseURL},info)=>{
  test.skip(info.project.name!=='laptop','walking does not depend on the screen')
  const g=driver(page,info),order=[...chapterOne,'register','dial',...J.ids]
  await page.emulateMedia({reducedMotion:'no-preference'})
  await seed(page,{room:0,dusk:true,bolt:true,done:Object.fromEntries(order.slice(0,order.indexOf(next)).map(id=>[id,true]))});await page.goto(baseURL);await g.idle()
  const {walks,short}=await page.evaluate(()=>{
    const W=window.bellweather,{pip,world:{floor,pull,stops}}=W,short=[];let walks=0,now=1e7
    for(const {id,x,z} of W.grounds())for(const [from,[a,b,,y]] of Object.entries(stops)){
      pip.put(floor,a,b,0,y);let after=false;const way=pip.walk(x,z,()=>{after=true},.5,pull,true);walks++
      for(let n=0;n<60*70&&!after&&way;n++)pip.step(1/60,now+=1000/60,pip.az,false,false)
      const off=Math.hypot(pip.at.x-x,pip.at.z-z);if(!after||off>1.3)short.push(`${id} from ${from}: ${way?after?'':'never done, ':'no way, '}${off.toFixed(1)} off`);pip.halt()
    }
    // Whoever stands there already gets on with it as well.
    let here=false;pip.walk(pip.at.x+.1,pip.at.z,()=>{here=true},.5,pull,true);for(let n=0;n<9;n++)pip.step(1/60,now+=1000/60,pip.az,false,false);if(!here)short.push('a walk of no steps never ends')
    return {walks,short}
  })
  expect(walks).toBeGreaterThan(100);expect(short).toEqual([])
})

test('whoever comes into a room can be seen',async({page,baseURL},info)=>{
  test.skip(...fromOutside)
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

test('a mouse and a trackpad do out here what they do elsewhere',async({page,baseURL},info)=>{
  test.skip(info.project.name!=='laptop','there is no mouse on a phone')
  const g=driver(page,info),pip=what=>page.evaluate(k=>window.bellweather.pip[k],what)
  await seed(page,{room:0,done:{}});await page.goto(baseURL);await g.idle()
  const drag=async button=>{const from=await pip('az');await page.mouse.move(700,300);await page.mouse.down({button});await page.mouse.move(800,300,{steps:4});await page.mouse.up({button});await g.idle();return Math.abs(await pip('az')-from)}
  expect(await drag('right'),'the right button is left to the browser').toBeLessThan(.01)
  expect(await drag('left')).toBeGreaterThan(.15)
  // A button let go outside of the window is noticed as soon as the mouse is back.
  await page.mouse.move(700,300);await page.mouse.down();await page.mouse.move(720,300)
  const yaw=await page.evaluate(()=>{const c=document.querySelector('canvas'),move=x=>c.dispatchEvent(new PointerEvent('pointermove',{pointerId:1,pointerType:'mouse',buttons:0,clientX:x,clientY:300}));move(740);const a=window.bellweather.pip.az;move(900);return window.bellweather.pip.az-a})
  expect(yaw).toBe(0);await page.mouse.up();await g.idle()
  // Two fingers on a trackpad: the browser sends a wheel with Ctrl held down, and must not enlarge the page itself.
  const near=await pip('far'),kept=await page.evaluate(()=>document.querySelector('canvas').dispatchEvent(new WheelEvent('wheel',{deltaY:-20,ctrlKey:true,bubbles:true,cancelable:true})))
  await g.idle();expect(kept,'the page keeps its size').toBe(false);expect(await pip('far')).toBeLessThan(near*.9)
})

test('a key held down keeps turning the view',async({page,baseURL},info)=>{
  test.skip(info.project.name!=='laptop','the keyboard is for desktop')
  const g=driver(page,info),az=()=>page.evaluate(()=>window.bellweather.pip.az)
  await seed(page,{room:0,done:{}});await page.goto(baseURL);await g.idle()
  const from=await az();await page.keyboard.press('e');await g.idle();const step=await az()-from;expect(Math.abs(step)).toBeGreaterThan(.3)
  // Held, it goes on past the first step, the same way round, and stops when it is let go.
  const mid=await az();await page.keyboard.down('e');await expect.poll(async()=>(await az()-mid)/step,{message:'keeps turning'}).toBeGreaterThan(1.6);await page.keyboard.up('e');await g.idle()
  const end=await az();await page.waitForTimeout(400);expect(await az()).toBe(end)
  // A Mac never says that a key was let go while Cmd was down, so letting go of Cmd ends the turn.
  const key=(type,key)=>page.evaluate(([t,key])=>window.dispatchEvent(new KeyboardEvent(t,{key,bubbles:true})),[type,key])
  await key('keydown','e');await expect.poll(async()=>(await az()-end)/step,{message:'turns again'}).toBeGreaterThan(1.6);await key('keydown','Meta');await key('keyup','Meta');await g.idle()
  const last=await az();await page.waitForTimeout(400);expect(await az()).toBe(last)
})

test('the map names a place once somebody has been there, and leads back to it',async({page,baseURL},info)=>{
  const g=driver(page,info),named=name=>page.locator('.map').getByRole('button',{name}),map=async()=>{await g.press('Menu');await g.press('Town map')}
  await seed(page,{room:0,done:{}});await page.goto(baseURL);await g.idle()
  await map();await expect(named('Front garden')).toBeVisible();await expect(named('The square')).toHaveCount(0);await g.press('Stay here')
  // Nobody is stopped from walking into the square long before its chapter. The tower is another matter.
  await stand(page,1.2,3,Math.PI,1.7);await g.idle();await expect(page.locator('h1')).toHaveText('The square')
  await g.press('The clockworks');await expect(g.status()).toContainText('bolted on the other side')
  await stand(page,-24.5,14.4,Math.PI);await g.idle();await map()
  await g.click(named('The square'));await g.idle();await expect(page.locator('dialog')).toBeHidden();await expect(page.locator('h1')).toHaveText('The square')
  const [x,,z]=await at(page);expect(far([x,0,z],[0,0,2])).toBeLessThan(10)
  // It leads home just as well after a stroll, although that is where the game thinks Pip is all along.
  await map();await g.click(named('Front garden'));await g.idle();await expect(page.locator('h1')).toHaveText('Front garden')
})

test('the name of the place opens the map, and the map shows which way Pip looks',async({page,baseURL},info)=>{
  const g=driver(page,info),wedge=page.locator('.map .look'),ways=[]
  await seed(page,{room:0,done:{}});await page.goto(baseURL);await g.idle()
  for(const yaw of [0,Math.PI/2]){
    await stand(page,-24.5,14.4,yaw);await g.idle();await g.click(page.locator('#here'));await expect(wedge).toBeVisible()
    ways.push(await wedge.evaluate(e=>parseFloat(e.style.rotate)));await g.press('Stay here')
  }
  const turned=Math.abs((ways[1]-ways[0]+540)%360-180);expect(turned).toBeGreaterThan(75);expect(turned).toBeLessThan(105)
})

test('the map also leads away from the closed bridge, and the train waits at the station then',async({page,baseURL},info)=>{
  const g=driver(page,info),order=[...chapterOne,'register','dial',...J.ids],berth=()=>page.evaluate(()=>window.bellweather.evening.berth)
  await seed(page,{room:12,dusk:true,done:Object.fromEntries(order.slice(0,order.indexOf('weights')).map(id=>[id,true])),seen:{12:true,w18:true}});await page.goto(baseURL);await g.idle()
  expect(await berth()).toBe('bridge')
  await g.press('Menu');await g.press('Town map');await g.click(page.locator('.map').getByRole('button',{name:'The square'}));await g.idle()
  await expect(page.locator('h1')).toHaveText('The square');expect(await berth(),'the train is where Pip can get on').toBe('start')
})

test('what matters later has something to say before that, to a tap and to a key',async({page,baseURL},info)=>{
  const g=driver(page,info),tried=new Set
  // Tap one thing after another that sounds of wood, until somebody says these words. A tap on something further off walks there.
  const says=async(name,words)=>{
    for(let i=0;i<14;i++){
      expect(await page.evaluate(n=>window.bellweather.face(n),name),name).toBe(true);await g.idle()
      const next=await page.evaluate(tried=>{const W=window.bellweather;for(let y=90;y<innerHeight-90;y+=6)for(let x=6;x<innerWidth-6;x+=6){const k=W.pokes(x,y);if(k&&k.startsWith('wood')&&!tried.includes(k)&&!W.means(x,y)&&document.elementFromPoint(x,y)?.id==='world')return [k,x,y]}return null},[...tried])
      if(!next)return false
      tried.add(next[0]);await g.at(next[1],next[2]);await g.idle();if((await g.status().textContent()).includes(words))return true
    }
  }
  await seed(page,{room:0,done:{},seen:{w9:true}});await page.goto(baseURL);await g.idle()
  for(const id of ['notice','ticket','paper']){
    const words=J.early[id],name=J.names[id];tried.clear();expect(await says(name,words),name).toBe(true);expect((await g.where()).focus).toBe('')
    if(g.mobile)continue
    await page.evaluate(n=>window.bellweather.face(n,0),name);await g.idle();await g.walk(.05,()=>page.keyboard.down('w'),()=>page.keyboard.up('w'))
    await page.evaluate(()=>{document.querySelector('#message').textContent=''});await expect(page.locator('#use')).toBeVisible();await page.keyboard.press(' ');await expect(g.status(),name+' with a key').toContainText(words)
  }
})

test('the train waiting at the platform says where the way in is, from any side',async({page,baseURL},info)=>{
  const g=driver(page,info),order=[...chapterOne,'register','dial']
  await seed(page,{room:9,dusk:true,done:Object.fromEntries(order.map(id=>[id,true]))});await page.goto(baseURL);await g.idle()
  // From the far side of the rails, and from behind it.
  for(const [x,z,to] of [[-37.5,27,Math.PI/2],[-35,33,2.7]]){
    await stand(page,x,z,to,1.4);await g.idle();await g.poke('horn','The way in is from the platform')
    expect((await g.where()).room).toBe(9)
  }
})

test('a hint only calls a thing close by where it is',async({page,baseURL},info)=>{
  // All the places out of doors are one place to the game, but not to whoever looks for something.
  const g=driver(page,info),done=Object.fromEntries([...chapterOne,'register','dial'].map(id=>[id,true]))
  await seed(page,{room:9,dusk:true,done});await page.goto(baseURL);await g.idle()
  // What a hint has said once it says again, for wherever Pip is by then.
  for(const [x,z,to,y,words] of [[0,9,Math.PI,1.7,'Go to the station'],[-29.1,29.5,.2,1.6,'It is close by, under the brass pin']]){
    await stand(page,x,z,to,y);await g.idle();await g.press('Hint');if(!x)await g.press('Where is that?')
    await expect(g.note).toContainText(words);await g.note.getByRole('button',{name:'Close'}).press('Enter');await g.idle()
  }
})

test('a house between the camera and Pip steps aside, and a tap goes past it',async({page,baseURL},info)=>{
  test.skip(...fromOutside)
  const g=driver(page,info),done=Object.fromEntries([...chapterOne,'register','dial',...J.ids].map(id=>[id,true]))
  await seed(page,{room:18,done,dusk:true,seen:{18:true}});await page.goto(baseURL);await g.idle()
  const aside=()=>page.evaluate(()=>window.bellweather.world.beside.filter(([,share])=>share>.12).length)
  await stand(page,1.2,3.4,Math.PI,1.7);await g.idle();expect(await aside(),'nothing in the way').toBe(0)
  // With the back to the houses on the west side, the camera looks out from between them.
  await stand(page,-4,1.4,Math.PI/2,1.7);await g.idle();expect(await aside()).toBeGreaterThan(0)
  expect(await page.evaluate(()=>window.bellweather.plain()),'Pip can be seen').toBe(true)
  expect(await page.evaluate(()=>window.bellweather.find('Mica')||window.bellweather.find('Rosa')||window.bellweather.find('Town calendar')),'so can the square').toBeTruthy()
  // Indoors every house is whole again, or its walls would swallow taps in the rooms.
  await page.evaluate(()=>window.bellweather.visit(8));await g.idle();expect(await aside()).toBe(0);await g.press('Timetable');expect((await g.where()).focus).toBe('timetable')
})

test('without WebGL 2 the page says so',async({page,baseURL})=>{
  await page.addInitScript(()=>{const get=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(kind,...rest){return kind==='webgl2'?null:get.call(this,kind,...rest)}})
  await page.goto(baseURL)
  await expect(page.getByRole('alert')).toContainText('WebGL 2')
})
