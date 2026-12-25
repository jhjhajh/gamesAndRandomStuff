import {test,expect,driver,seed,chapterOne,atRest,eyes} from './helpers.js'
import {J,FIRST} from '../games/bellweather/chapters.js'
import {solutions as S} from '../games/bellweather/puzzles.js'
import {puzzles} from './answers.js'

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

test('the view never whirls round by itself',async({page,baseURL},info)=>{
  await page.emulateMedia({reducedMotion:'no-preference'})
  const g=await begin(page,baseURL,info)
  // What there is to see is right behind Pip.
  await page.evaluate(()=>window.bellweather.stand(0,.6,0));await g.idle();const from=await way(page)
  const quickest=await page.evaluate(async()=>{
    // Over a tenth of a second at a time: some browsers give the time in whole milliseconds, which is too coarse for a single picture.
    const {pip}=window.bellweather,trail=[];let most=0,still=0
    pip.face(pip.at.x+.1,pip.at.z-9)
    return new Promise(done=>{const look=t=>{
      still=trail.length&&Math.abs(pip.az-trail.at(-1)[1])<1e-4?still+1:0;trail.push([t,pip.az]);while(trail.length>2&&t-trail[1][0]>=100)trail.shift()
      const [since,az]=trail[0];if(t-since>=100)most=Math.max(most,Math.abs(pip.az-az)/(t-since)*1000)
      if(still>20)done(most);else requestAnimationFrame(look)
    };requestAnimationFrame(look)})
  })
  expect(Math.abs(turn((await way(page)).to,from.to))).toBeGreaterThan(3);expect(quickest).toBeGreaterThan(1);expect(quickest).toBeLessThan(4.4)
})

test('what a hint points at waits at the edge, on the side to turn to',async({page,baseURL},info)=>{
  const g=await begin(page,baseURL,info,{room:3,done:all(order.slice(0,3))})
  await page.evaluate(()=>{const {pip}=window.bellweather;pip.put(pip.floor,2.4,2.6,2.4);pip.az=2.4+Math.PI;window.dispatchEvent(new Event('resize'))});await g.idle()
  await g.press('Hint');await g.press('Where is that?');await g.press('Close').catch(()=>{});await g.idle()
  const mark=page.locator('#destinations [data-important=true]:not([hidden])');await expect(mark).toHaveCount(1);await expect(mark).toHaveAttribute('data-side',/left|right/)
  const box=await mark.boundingBox(),{width:w}=page.viewportSize();expect(box.x).toBeGreaterThanOrEqual(0);expect(box.x+box.width).toBeLessThanOrEqual(w+1)
})

// How much of the picture has nothing in it, from 0 to 1.
const holes=page=>page.evaluate(()=>{window.__PAINT__=true;const n=window.bellweather.empty();window.__PAINT__=false;return n})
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
      expect(await holes(page),'room '+room+' from '+[x,z]+', looking '+Math.round(to*57.3)+'° round and '+Math.round(down*57.3)+'° down').toBeLessThan(.0002)
    }
  }
})

// These force the view themselves, so the run that plays everything through Pip's eyes would only do them twice.
const twice=[eyes,'the ordinary run sees to this'],before=goal=>all(order.slice(0,order.indexOf(goal))),known=Object.fromEntries(J.rooms.map((_,i)=>[i+FIRST,true]))
const change=async(page,g,state)=>{await page.evaluate(now=>localStorage.setItem('bellweather-1',JSON.stringify({...JSON.parse(localStorage.getItem('bellweather-1')),pieces:{},items:[],...now})),state);await page.reload();await g.idle()}
// What there is to look at under a roof: how far the story is by then, the room and the thing.
const sights=[['photos',1,'Family album'],['photos',1,'Letters'],['photos',2,'Armchair'],['pipes',3,'Stove'],['pipes',3,'Sink'],['music',5,'Pillow'],['music',5,'Music box'],['music',5,'Window'],['train',2,'Railway'],['train',2,'Painting'],
  ['light',4,'Bookshelf'],['light',4,'Mirror'],['drawers',4,'Desk'],['film',6,'Film crates'],['film',6,'Projector'],['final',7,'Model town'],['register',8,'Tower bells'],['register',8,'Timetable'],['register',8,'Register'],['dial',8,'Tower clock'],
  ['seats',10,'Passengers'],['seats',10,'Clipboard'],['lamp',10,'Signal repeater'],['lamp',10,'Lamp code'],['levers',11,'Lever frame'],['levers',11,'Logbook'],['sorting',13,'Pigeonholes'],['stamps',13,'Stamp drawer'],['stamps',13,'Rate card'],
  ['stars',16,'Star chart'],['stars',16,'Almanac'],['shadow',16,'Harbour lamp'],['shadow',16,'Harbour lights'],['drum',17,'Chime drum'],['keys',17,'Cabinet']]
for(const part of [0,1,2,3])test('a close-up has walls all round, and stepping back leaves the thing in sight · part '+(part+1),async({page,baseURL},info)=>{
  test.skip(...twice);test.skip(...atRest)
  const g=await begin(page,baseURL,info,{seen:known})
  for(const [goal,room,name] of sights.slice(part*9,part*9+9)){
    await change(page,g,{room,done:before(goal)});await g.press(name)
    const w=await g.where();expect(w.view||w.focus,name+' opens').toBeTruthy()
    expect(await holes(page),'open sky round '+name).toBeLessThan(open.includes(room)?.035:.01)
    for(let i=0;i<3;i++){const {view,focus}=await g.where();if(!view&&!focus)break;await g.press('Back')}
    expect(await page.evaluate(n=>window.bellweather.find(n),name),name+' is still in sight').not.toBeNull()
  }
})

test('what is only there for Pip’s own eyes takes up no room from outside',async({page,baseURL},info)=>{
  test.skip(info.project.name!=='laptop','the rule is the same on every screen')
  const g=await begin(page,baseURL,info,{room:10,done:before('seats'),seen:known},false),wide=()=>page.evaluate(()=>{const [a,,b]=window.bellweather.frame();return (b-a)/innerWidth})
  expect(await wide()).toBeGreaterThan(.42);await page.keyboard.press('v');await g.idle();await page.keyboard.press('v');await g.idle();expect(await wide()).toBeGreaterThan(.42)
})

test('nobody backs out through a door they cannot see',async({page,baseURL},info)=>{
  test.skip(info.project.name!=='laptop','the same rule for keys and for the ring')
  const g=await begin(page,baseURL,info,{done:before('final'),seen:known})
  for(const door of ['Kitchen','Study','Living room']){
    await g.press('Entrance hall').catch(()=>{});expect((await g.where()).room).toBe(1)
    await page.evaluate(n=>{const g=window.bellweather;g.face(n,0);g.pip.az+=Math.PI;window.dispatchEvent(new Event('resize'))},door);await g.idle()
    await g.walk(2.5,()=>page.keyboard.down('s'),()=>page.keyboard.up('s'));expect((await g.where()).room,'backwards to the '+door).toBe(1)
    await page.evaluate(n=>window.bellweather.face(n,0),door);await g.idle();await g.walk(2.5,()=>page.keyboard.down('w'),()=>page.keyboard.up('w'));await g.idle();await expect(page.locator('h1')).toHaveText(door)
  }
})

test('the floor of a room is the same whichever way it was first seen',async({page,baseURL},info)=>{
  test.skip(info.project.name!=='laptop','the floor is the same on every screen');test.skip(...twice)
  const g=await begin(page,baseURL,info,{done:all(order),seen:known},false),rooms=[2,3,4,5,6,7,13]
  // Where Pip can stand, as a drawing in letters.
  const plan=()=>page.evaluate(()=>{const f=window.bellweather.pip.floor;let s='';for(let z=-3.6;z<3.7;z+=.4){for(let x=-3.6;x<3.7;x+=.4)s+=f.stand(x,z,.1,.5)===null?'#':'.';s+='\n'}return s})
  const seen=async turns=>{
    const out={}
    for(const room of rooms){
      if((await g.where()).eyes)await page.keyboard.press('v')
      expect(await page.evaluate(i=>window.bellweather.visit(i),room)).toBe(true);await g.idle();for(let i=0;i<turns;i++)await g.press('Rotate right')
      await page.keyboard.press('v');await g.idle();out[room]=await plan()
    }
    return out
  }
  const first=await seen(0);await page.reload();await g.idle();const other=await seen(2)
  for(const room of rooms){expect(first[room],'some of the floor is free in room '+room).toContain('....');expect(other[room],'room '+room).toBe(first[room])}
})

test('Pip goes up to what was tapped until it can be seen well',async({page,baseURL},info)=>{
  test.skip(...twice);test.skip(...atRest)
  const g=await begin(page,baseURL,info,{room:0,done:before('ticket'),seen:known})
  // Whatever can be poked from here, by its sound and number, with a point that reaches it.
  const about=()=>page.evaluate(()=>{const out={};for(let y=110;y<innerHeight-150;y+=15)for(let x=9;x<innerWidth-9;x+=15){const o=document.elementFromPoint(x,y)?.id==='world'&&!window.bellweather.means(x,y)&&window.bellweather.pokes(x,y);if(o)(out[o]||=[]).push([x,y])}return out})
  let tried=0
  for(const [x,z,to] of [[0,14,Math.PI],[-24,16,Math.PI]]){
    await page.evaluate(a=>window.bellweather.stand(...a),[x,z,to]);await g.idle();const start=await about()
    for(const [o,spots] of Object.entries(start).filter(([,s])=>s.length>2).slice(0,4)){
      await page.evaluate(a=>window.bellweather.stand(...a),[x,z,to]);await g.idle();const [a,b]=spots[spots.length>>1];await g.at(a,b);await g.idle()
      if((await g.where()).room!==0&&!(await g.where()).wild)continue
      tried++;expect(Object.keys(await about()),o+', tapped at '+[a,b]+' from '+[x,z]).toContain(o)
    }
  }
  expect(tried).toBeGreaterThan(3)
})

test('the light on the floor in front of a door is floor, and only the door leads through',async({page,baseURL},info)=>{
  const g=await begin(page,baseURL,info,{done:before('final'),seen:known})
  for(const door of ['Kitchen','Living room']){
    // Pip stands almost three steps from the door and looks down at the floor in front of it.
    await page.evaluate(n=>{const g=window.bellweather;g.visit(1);g.face(n,0,1.2);g.pip.pitch=.7;window.dispatchEvent(new Event('resize'))},door);await g.idle()
    const [x,y]=await page.evaluate(()=>{const {pip,spot}=window.bellweather;return spot(pip.at.x-2*Math.sin(pip.az),pip.at.y+.02,pip.at.z-2*Math.cos(pip.az))})
    expect(await page.evaluate(p=>window.bellweather.means(...p)||'',[x,y]),'the floor before the '+door).toBe('')
    await g.at(x,y);await g.idle();expect((await g.where()).room,'a tap on the floor before the '+door).toBe(1)
    await page.evaluate(n=>window.bellweather.face(n,0),door);await g.idle();await g.press(door);await expect(page.locator('h1')).toHaveText(door);await g.idle()
  }
})

test('Mica keeps off the turntable while it is looked at from above',async({page,baseURL},info)=>{
  const g=await begin(page,baseURL,info,{room:12,done:before('rings'),seen:known}),mica=()=>page.evaluate(()=>!!window.bellweather.find('Mica'))
  // They wait right on it, which is fine until somebody has to see the rails.
  expect(await mica()).toBe(true);await g.open('Turntable');expect((await g.where()).view).toBe('rings');expect(await mica()).toBe(false)
  await g.press('Back');await g.idle();expect(await mica()).toBe(true)
})

test('whoever comes into a room has the room before them',async({page,baseURL},info)=>{
  test.skip(...twice);test.skip(...atRest)
  const g=await begin(page,baseURL,info,{done:all(order),seen:known}),near=[],ways=(await page.evaluate(()=>window.bellweather.doors())).filter(([,to])=>![0,9,12,14,15,18].includes(to));expect(ways.length).toBeGreaterThan(15)
  for(const [from,to] of ways){
    await page.evaluate(([a,b])=>{window.bellweather.visit(a);window.bellweather.visit(b)},[from,to]);await g.idle()
    // How far it is to the first thing that reaches up to the eyes, straight ahead and a little to either side. One looks across a bed.
    const free=await page.evaluate(()=>{const {pip}=window.bellweather,{x,y,z}=pip.at,to=pip.az+Math.PI;return [-.3,0,.3].map(a=>pip.floor.gape(x,y+1.95,z,Math.sin(to+a),Math.cos(to+a),4))})
    if(free[1]<1.5||Math.min(...free)<1)near.push(from+' to '+to+': '+free.map(n=>n.toFixed(1)).join(', '))
  }
  expect(near).toEqual([])
})

test('whoever is in a room is in the picture when Pip comes in',async({page,baseURL},info)=>{
  const g=await begin(page,baseURL,info,{seen:known})
  for(const [room,goal,who] of [[10,'seats','Passengers'],[16,'stars','Edda'],[16,'shadow','Edda']]){
    await change(page,g,{room,done:before(goal)})
    expect(await page.evaluate(n=>window.bellweather.find(n),who),who+' before '+goal).not.toBeNull()
  }
})

test('words about a small thing keep off it',async({page,baseURL},info)=>{
  const g=await begin(page,baseURL,info,{room:18,done:before('ticket'),seen:known})
  await page.evaluate(()=>window.bellweather.stand(.8,3.7,Math.PI,1.7));await g.idle()
  // The cat asleep on the table is the only soft thing in the square.
  const cat=await page.evaluate(()=>{const l=[];for(let y=100;y<innerHeight-6;y+=6)for(let x=6;x<innerWidth-6;x+=6)if(document.elementFromPoint(x,y)?.id==='world'&&String(window.bellweather.pokes(x,y)).startsWith('cloth'))l.push([x,y]);return l})
  // Noted by the page itself: on a slow machine the words are gone again before anybody outside has measured them.
  await page.evaluate(()=>{const m=document.querySelector('#message'),look=()=>{if(!m.hidden&&m.textContent.includes('The cat opens one eye')){const {x,y,right,bottom}=m.getBoundingClientRect();window.__words=[x,y,right,bottom]}requestAnimationFrame(look)};look()})
  await g.at(...cat[cat.length>>1])
  await expect.poll(async()=>{const b=await page.evaluate(()=>window.__words);return b?cat.filter(([x,y])=>x>b[0]&&x<b[2]&&y>b[1]&&y<b[3]).length/cat.length:1},{message:'how much of the cat the words cover'}).toBeLessThan(.2)
})

test('after a repair Pip looks at what it has changed',async({page,baseURL},info)=>{
  test.skip(...twice);test.skip(...atRest)
  const g=await begin(page,baseURL,info,{seen:known})
  // A way that has opened, or where the thing stands.
  for(const [id,room,name,what] of [['ticket',9,'Ticket machine','Carriage'],['lamp',10,'Signal repeater','Signal box'],['weights',12,'Bridge scale',[26.4,-24]],['rings',12,'Turntable',[22.4,-24]]]){
    await change(page,g,{room,done:before(id)});await g.press(name);await g.tiles(...S[id]);await g.out()
    if(typeof what==='string')expect(await page.evaluate(n=>window.bellweather.find(n),what),what+' after '+id).not.toBeNull()
    else{const p=await way(page);expect(Math.abs(turn(Math.atan2(what[0]-p.x,what[1]-p.z),p.to)),'what '+id+' has changed is straight ahead').toBeLessThan(g.mobile?.3:.5)}
  }
})

// Every page there is to read again once its puzzle is solved.
for(const [part,ids] of [['the house and the line',['final','register','dial','levers','name']],['the post and the mill',['sorting','stamps','gears','oven']],['the harbour and the square',['ropes','shadow','drum','keys','calendar']]])test('a page of the story is seen from where Pip could stand · '+part,async({page,baseURL},info)=>{
  test.skip(...twice);test.skip(...atRest)
  const g=await begin(page,baseURL,info,{seen:known}),dialog=page.locator('dialog')
  for(const id of ids){
    await change(page,g,{room:puzzles[id][1],done:all(order.slice(0,order.indexOf(id)+1))})
    await page.evaluate(k=>window.bellweather.approach(k,true),id);await g.idle();await g.click(page.locator('#note button').filter({hasText:/again/}).first())
    for(let n=1;await dialog.isVisible();n++){
      await g.idle();const s=await page.evaluate(()=>{
        const g=window.bellweather,[x,y,z]=g.camera().at,{floor}=g.pip,on=floor.stand(x,z,floor.base(x,z)+.1,1.2),look=g.gaze();return {pip:g.pip.figure.visible,look,what:look&&g.means(look.x,look.y),up:on===null?0:y-on,out:g.where().wild?0:Math.max(Math.abs(x),Math.abs(z))}
      }),page_=id+', page '+n
      expect(s.pip,'Pip is in the picture of '+page_).toBe(false);expect(s.out,'how far out of the middle of the room '+page_+' is seen from').toBeLessThan(4)
      if(s.look){expect(s.look.clear,s.look.id+' is in sight on '+page_).toBe(true);expect(s.up,'the height of the eyes on '+page_).toBeGreaterThan(1.3);expect(s.up,'the height of the eyes on '+page_).toBeLessThan(2)}
      // The book had stepped aside for the bells, and the page about it showed the floor.
      if(id==='register')expect(s.what,'what the page about the book looks at').toBe('lectern')
      await g.click(dialog.locator('.choices button').last());await g.idle()
    }
  }
})

test('on the train Pip sees the line come nearer',async({page,baseURL},info)=>{
  test.skip(...twice);await page.emulateMedia({reducedMotion:'no-preference'})
  await begin(page,baseURL,info,{room:12,done:all(order.slice(0,order.indexOf('name')+1)),seen:known})
  await page.evaluate(()=>{
    const {camera,evening,pip,film}=window.bellweather;window.__ride=[];film('cross')
    const look=()=>{if(!document.body.classList.contains('cinema'))return;const [x,y,z]=camera().at,[a,b,c]=evening.at(evening.s+3.35);window.__ride.push({s:evening.s,off:Math.hypot(x-a,z-c),up:y-b,pip:pip.figure.visible});requestAnimationFrame(look)};requestAnimationFrame(()=>requestAnimationFrame(look))
  })
  await expect(page.getByRole('heading',{name:'Wren'})).toBeVisible({timeout:120000})
  const ride=await page.evaluate(()=>window.__ride);expect(ride.length).toBeGreaterThan(3);expect(new Set(ride.map(r=>Math.round(r.s))).size,'places on the way').toBeGreaterThan(3)
  for(const r of ride){expect(r.pip).toBe(false);expect(r.off,'beside the line').toBeLessThan(1);expect(r.up).toBeGreaterThan(1.5);expect(r.up).toBeLessThan(3.5)}
})
