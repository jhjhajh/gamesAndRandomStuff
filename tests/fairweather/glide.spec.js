import {test,expect,seed,driver,before,patience} from './helpers.js'
import {FAR,slates} from '../../games/fairweather/valley.js'

// Pip stands on the terrace of the station with the umbrella, and the valley is four units lower.
const high=async(page,done=before('choir'),more={})=>{await seed(page,{room:0,done,...more});await page.goto('')}
const place=page=>page.evaluate(()=>{const {pip}=window.fairweather,{x,y,z}=pip.at;return {x,y,z,air:!!pip.wing}})
const stand=async(page,g,...at)=>{await page.evaluate(at=>window.fairweather.stand(...at),at);await g.idle()}
// A column of warm air to try things with.
const warm=(page,l)=>page.evaluate(l=>{window.fairweather.world.lifts.push({r:1.6,on:true,...l})},l)

for(const [what,done,low] of [['with the umbrella Pip glides over the edge of the terrace',before('choir'),true],['without the umbrella Pip stays up there',{late:true},false]])test(what,async({page},info)=>{
  await high(page,done);const g=driver(page,info);await g.idle();await stand(page,g,0,21.6,Math.PI)
  // As long as it takes to get over the edge, or to come to a stand at it. A slow machine draws only a few pictures a second.
  await page.keyboard.down('ArrowUp');await page.evaluate(()=>new Promise(done=>{const {pip}=window.fairweather;let x=1e9,z=0,still=0;const look=()=>{still=Math.hypot(pip.at.x-x,pip.at.z-z)<.001?still+1:0;x=pip.at.x;z=pip.at.z;if(pip.wing||pip.at.y<6||still>20)done();else requestAnimationFrame(look)};look()}));await page.keyboard.up('ArrowUp');await g.idle()
  const at=await place(page);expect(at.air).toBe(false);if(low)expect(at.y).toBeLessThan(5);else expect(at.y).toBeCloseTo(7,0)
})
test('a tap down in the valley goes through the air, and one up on the terrace goes round by the stairs',async({page},info)=>{
  await high(page);const g=driver(page,info);await g.idle();await stand(page,g,-3,22,Math.PI)
  const tap=async(x,y,z)=>{const p=await page.evaluate(a=>window.fairweather.spot(...a),[x,y,z]);expect(p,'in the picture').toBeTruthy();await g.at(...p)}
  await tap(-5.5,3.1,3);await g.idle();const down=await place(page);expect(Math.hypot(down.x+5.5,down.z-3)).toBeLessThan(3);expect(down.y).toBeLessThan(4)
  // From there back up nothing but the path is left.
  expect(await page.evaluate(()=>{const {pip,world}=window.fairweather;return pip.walk(0,24,null,.4,world.pull,true,2,7)})).toBe(true);await g.idle()
  expect((await place(page)).y).toBeCloseTo(7,0)
})
test('warm air carries Pip up, holds on, and lets go with the next tap',async({page},info)=>{
  await high(page);const g=driver(page,info);await g.idle()
  await warm(page,{x:-1.2,z:15,low:3,top:13});await stand(page,g,0,22,Math.PI)
  await g.at(...await page.evaluate(()=>window.fairweather.spot(-1.2,11,15)));await g.idle()
  expect(await place(page)).toMatchObject({air:true});const at=await place(page);expect(at.y).toBeCloseTo(13,0);expect(Math.hypot(at.x+1.2,at.z-15)).toBeLessThan(1)
  // Nothing in the save stands in the air.
  expect((await g.save()).at?.[3]??7).toBeLessThan(8)
  expect(await page.evaluate(()=>{const {pip}=window.fairweather;return pip.walk(-6,1)})).toBe(true);await g.idle()
  const down=await place(page);expect(down.air).toBe(false);expect(Math.hypot(down.x+6,down.z-1)).toBeLessThan(1.5)
})
test('out over the sea Mica pulls Pip back to the shore',async({page},info)=>{
  await high(page);const g=driver(page,info);await g.idle();await stand(page,g,59.4,-47,Math.PI,14.2)
  const said=await g.told(()=>push(page,g,p=>p.air||near(p,[59.4,-47])>6))
  expect(said).toMatch(/Mica|water|wet|sea/i);const at=await place(page);expect(at.air).toBe(false)
  expect(await page.evaluate(()=>{const {pip,world}=window.fairweather,{x,z}=pip.at;return world.floor.stand(x,z,pip.at.y,.4)!==null})).toBe(true)
})
test('with everything moving Pip hangs in the air for a while, and what a walk is for happens after the landing',async({page},info)=>{
  await page.emulateMedia({reducedMotion:'no-preference'});await high(page);const g=driver(page,info);await g.idle();await stand(page,g,-3,22,Math.PI)
  const all=await page.evaluate(()=>new Promise(done=>{
    const {pip,world,camera}=window.fairweather,seen=[],lens=camera().lens;let there=false
    pip.walk(-6,2,()=>{there=!pip.wing},.4,world.pull,true,2,3)
    const look=n=>{seen.push([pip.at.y,!!pip.wing,camera().lens-lens]);if(there||n>1500)done({there,seen});else requestAnimationFrame(()=>look(n+1))};look(0)
  }))
  expect(all.there).toBe(true);const air=all.seen.filter(s=>s[1]);expect(air.length).toBeGreaterThan(3)
  // It goes down gently and the picture opens a little.
  expect(Math.max(...air.map(s=>s[2]))).toBeGreaterThan(1);for(let i=1;i<air.length;i++)expect(air[i][0]-air[i-1][0]).toBeGreaterThan(-3)
})
test('wherever one can come down there is a way home',async({page},info)=>{
  test.skip(info.project.name!=='laptop','the valley is the same on every screen');test.skip(patience>1,'only with reduced motion is a walk over at once')
  await high(page);const g=driver(page,info);await g.idle()
  expect(await page.evaluate(FAR=>{
    const {pip,world,stand}=window.fairweather,{floor,stops}=world,{nx,nz,cell}=floor,out=[],reach=(x,z,y)=>{floor.route([x,z],[1e4,1e4],y,.3);return floor.maze.done.slice()}
    const [a,b,,c]=stops[9],main=reach(a,b,c),seen=new Uint8Array(nx*nz)
    for(let j=16;j<nz-16;j++)for(let i=16;i<nx-16;i++){
      const n=j*nx+i;if(main[n]||seen[n])continue
      const x=floor.x+(i+.5)*cell,z=floor.z+(j+.5)*cell,y=floor.stand(x,z,world.ground(x,z)+.1,.3);if(y===null)continue
      let size=0;reach(x,z,y).forEach((d,k)=>{if(d){seen[k]=1;size++}});if(size<8)continue
      // Whoever can get there from one of the heights has to get home from there. What nobody could leave is no place to land, and then Pip comes down beside it.
      // Some ledges are higher than all of them, and than any warm air.
      const heights=[[-40,-67,16],[37,-60,13.4],[57,-45,14],[0,24,7]];if(![...heights,...world.lifts.map(l=>[l.x,l.z,l.top])].some(q=>q[2]-Math.hypot(q[0]-x,q[1]-z)/FAR>y-1))continue
      const [u,v,h]=heights.filter(q=>q[2]>y+1).sort((p,q)=>Math.hypot(p[0]-x,p[1]-z)-Math.hypot(q[0]-x,q[1]-z))[0]||[x,z,y]
      stand(u,v,0,h);if(pip.walk(x,z,null,.3,world.pull,true,2,y)!==true)continue
      const from=[pip.at.x,pip.at.y,pip.at.z].map(v=>v.toFixed(1)).join(' ')
      if(pip.walk(a,b,null,.5,world.pull,true,2,c)!==true||Math.hypot(pip.at.x-a,pip.at.z-b)>1)out.push(from+' with '+size+' squares')
    }
    return out
  },FAR),'places without a way out').toEqual([])
})
// On the way to the kite: two warm slates, and Pip on one of the rocks, with a view over the sea or of the Needle.
const rocks=async(page,info,needle,i,to)=>{
  await seed(page,{room:6,done:before('needle'),pieces:{needle}});await page.goto('');const g=driver(page,info);await g.idle();const [x,z,y]=slates[i];await stand(page,g,x+.9,z+.4,Math.atan2(to[0]-x,to[1]-z),y+.6);return g
}
const near=(a,[x,z])=>Math.hypot(a.x-x,a.z-z)
// Holds a key until something has happened, and lets go.
const push=async(page,g,until)=>{await page.keyboard.down('ArrowUp');await expect.poll(async()=>until(await place(page)),{timeout:60000,intervals:[60]}).toBe(true);await page.keyboard.up('ArrowUp');await g.idle()}
test('whoever falls into the sea on the way to the kite is back on the warm rock',async({page},info)=>{
  const g=await rocks(page,info,[0,1],0,[80,-52]);await push(page,g,p=>p.air);expect((await place(page)).air,'up in the warm air').toBe(true)
  // With everything moving an umbrella carries from up there to the edge of the sea, where it is turned back to the land. So the last part of the way down is left out.
  const view=await page.evaluate(()=>window.fairweather.pip.az);await push(page,g,async p=>{if(p.air&&p.y>3&&near(p,slates[0])>7)await page.evaluate(()=>{window.fairweather.pip.at.y=1.2});return !p.air});const at=await place(page)
  expect(near(at,slates[0])).toBeLessThan(2.6);expect(at.y).toBeGreaterThan(5)
  // They still look the way they were going.
  expect(Math.cos(await page.evaluate(()=>window.fairweather.pip.az)-view)).toBeGreaterThan(.8)
})
test('from a cold rock in the sea Mica takes Pip to the land',async({page},info)=>{
  const g=await rocks(page,info,[0,1],3,[80,-36]);await push(page,g,p=>p.y<3||near(p,slates[3])>6&&!p.air);const at=await place(page)
  expect(await page.evaluate(({x,y,z})=>{const {floor}=window.fairweather.world;floor.route([x,z],[1e4,1e4],y,.3);return floor.maze.done.reduce((n,d)=>n+d,0)},at)).toBeGreaterThan(600)
})
test('a tap on the Needle goes to the Needle, also through the warm air one stands in',async({page},info)=>{
  const g=await rocks(page,info,[0,1],1,[58,-46]);await g.at(...await page.evaluate(()=>window.fairweather.spot(58.6,14.1,-47.6)));await g.idle()
  const at=await place(page);expect(near(at,[58,-46])).toBeLessThan(3.4);expect(at.y).toBeGreaterThan(13)
})
test('wherever one stands on a warm slate the air carries Pip up',async({page},info)=>{
  await rocks(page,info,[4,0],4,[58,-46])
  expect(await page.evaluate(()=>{
    const {world,pip,stand}=window.fairweather,out=[];let tried=0
    for(const l of world.lifts)if(l.on)for(let a=-1.5;a<1.6;a+=.3)for(let b=-1.5;b<1.6;b+=.3){
      stand(l.x+a,l.z+b,0,l.low+.6);const x=pip.at.x-l.x,z=pip.at.z-l.z;if(Math.hypot(x,z)>l.r-.2||Math.abs(pip.at.y-l.low)>1)continue
      tried++;if(!pip.ride(l))out.push([x,z].map(v=>v.toFixed(1))+' from the middle')
    }
    return tried>100?out:'only '+tried+' places'
  })).toEqual([])
})
test('a tap on warm air carries Pip up with a jar in the hand as well, and the jar goes back to its place',async({page},info)=>{
  const g=await rocks(page,info,[0,1],1,[58,-46]),[x,z]=slates[0]
  await page.evaluate(([x,z])=>window.fairweather.stand(39.1,-56.5,Math.atan2(x-39.1,z+56.5),13),[x,z]);await g.idle();await g.jar(3)
  // High enough up in it not to hit Pip, who gets the weather otherwise.
  await g.at(...await page.evaluate(a=>window.fairweather.spot(...a),[x,13.6,z]));await g.idle()
  const at=await place(page);expect(at.air).toBe(true);expect(near(at,[x,z])).toBeLessThan(2.4)
  await expect(page.locator('#jars [aria-pressed=true]')).toHaveCount(0);expect(await page.evaluate(()=>document.body.dataset.jar)).toBe('')
})
test('from warm air that is too low nobody gets to the Needle, and Pip stays up there',async({page},info)=>{
  const g=await rocks(page,info,[4,-1],4,[58,-46]);await page.evaluate(([x,z])=>{const {world,pip}=window.fairweather;pip.ride(world.lifts.find(l=>Math.hypot(l.x-x,l.z-z)<1))},slates[4]);await g.idle()
  const up=await place(page);expect(up.air).toBe(true);expect(up.y).toBeGreaterThan(10)
  await page.evaluate(()=>window.fairweather.pip.face(58,-46,14));await g.idle();const at=await page.evaluate(()=>window.fairweather.spot(55.2,14.1,-45.6))
  // Somebody who taps twice is not simply put there either.
  expect(await g.told(()=>g.at(...at))).toMatch(/higher up/);await g.at(...at);await g.idle()
  const p=await place(page);expect(p.air).toBe(true);expect(near(p,slates[4])).toBeLessThan(1);expect((await g.save()).done.needle).toBeFalsy()
})
test('from the edge of the ridge a tap on the side of a rock or on the gangway sends nobody down to the water',async({page},info)=>{
  const g=await rocks(page,info,[],1,[58,-46])
  for(const [what,x,y,z] of [['the wall of the wide rock',52.2,8.5,-57.5],['a post of the gangway',42.1,12.8,-53.1]]){
    await page.evaluate(([x,z])=>window.fairweather.stand(39.1,-56.5,Math.atan2(x-39.1,z+56.5),13),[x,z]);await g.idle()
    const p=await page.evaluate(a=>window.fairweather.spot(...a),[x,y,z]);expect(p,what+' is in the picture').toBeTruthy()
    await g.at(...p);await g.idle();expect((await place(page)).y,what).toBeGreaterThan(10)
  }
})
test('without warm air nobody gets to the Needle by tapping it, and it is answered',async({page},info)=>{
  const g=await rocks(page,info,[],1,[58,-46]);let tried=0
  // The kite, the thin rock beside it, the wide one below it, from three places along the edge of the ridge. The kite is seen from further back, too.
  const kite=[59.35,18.4,-47],all=[kite,[60.8,23,-48],[58,9,-46]]
  for(const [from,what] of [[[42.4,-54,13.2],all],[[40,-52.6,13.2],all],[[41.6,-57,13.2],all],[[33,-57,13.2],[kite]],[[28,-51.5,13.2],[kite]],[[20.4,-48.6,10],[kite]]])for(const at of what){
    await stand(page,g,from[0],from[1],Math.atan2(58-from[0],-46-from[1]),from[2])
    const [x,y]=await page.evaluate(a=>window.fairweather.spot(...a),at),free=await page.evaluate(([x,y,touch])=>x>0&&y>90&&x<innerWidth&&y<innerHeight&&document.elementFromPoint(x,y)?.tagName==='CANVAS'&&/^(|needle.*)$/.test(window.fairweather.means(x,y,touch)),[x,y,g.mobile])
    if(!free)continue
    tried++;expect(await g.told(()=>g.at(x,y)),from+' to '+at).toMatch(/way across|no bridge/);expect(near(await place(page),[58,-46]),from+' to '+at).toBeGreaterThan(9)
  }
  expect(tried).toBeGreaterThan(5)
})
test('a rock in the sea that is tapped from the edge of the ridge is answered from up there',async({page},info)=>{
  const [x,z]=[42.4,-54],g=await rocks(page,info,[],1,[x,z]);let tried=0
  for(const [i,[a,b,y]] of slates.entries()){
    await stand(page,g,x,z,Math.atan2(a-x,b-z),13.2)
    // Some are too far down to be in the picture, or the edge itself is in front of them.
    const at=await page.evaluate(([p,touch])=>{const {spot,means}=window.fairweather,[x,y]=spot(...p)||[-1,-1];return document.elementFromPoint(x,y)?.tagName==='CANVAS'&&[x,y,means(x,y,touch)]},[[a,y+.3,b],g.mobile]);if(at?.[2]!=='needle/tile'+i)continue
    // They all say the same, and nothing new is said while that can still be read.
    const said=await g.told(()=>g.at(at[0],at[1]));if(!tried++)expect(said).toMatch(/cold/);expect(near(await place(page),[x,z])).toBeLessThan(1)
  }
  expect(tried).toBeGreaterThan(0)
})
test('ground close by leads there, whatever warm air rises behind the hill',async({page},info)=>{
  await seed(page,{room:6,done:before('bunting')});await page.goto('');const g=driver(page,info);await g.idle()
  // From where Pip comes in the ridge goes up, and the warm air over the sea is hidden behind it.
  const [x,z]=[20.4,-48.6],warm=await page.evaluate(()=>window.fairweather.world.lifts.filter(l=>l.on).map(l=>[l.x,l.z]));expect(warm.length).toBeGreaterThan(1);let tried=0
  for(const [a,b] of warm)for(const far of [3,4,5,6]){
    const yaw=Math.atan2(a-x,b-z),to=[x+far*Math.sin(yaw),z+far*Math.cos(yaw)];if(Math.hypot(a-x,b-z)<15)continue
    await stand(page,g,x,z,yaw)
    const at=await page.evaluate(([[x,z],touch])=>{
      const {spot,means,world,pip,camera}=window.fairweather,y=world.ground(x,z),at=spot(x,y,z);if(!at||document.elementFromPoint(at[0],at[1])?.tagName!=='CANVAS'||means(at[0],at[1],touch))return
      // On the very edge of the hill one could mean either.
      const from=pip.at.clone().fromArray(camera().at),way=pip.at.clone().set(x,y,z).sub(from),l=way.length();return world.clear(from,way.normalize(),60)<l+1.5&&at
    },[to,g.mobile]);if(!at)continue
    tried++;await g.at(at[0],at[1]);await g.idle();const p=await place(page);expect(near(p,to),'to '+to+' and not into the air over '+[a,b]).toBeLessThan(3)
  }
  expect(tried).toBeGreaterThan(1)
})
