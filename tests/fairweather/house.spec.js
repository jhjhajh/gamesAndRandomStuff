import {test,expect,seed,before,driver} from './helpers.js'
import {forecast} from '../../games/fairweather/house-rules.js'
import {spots} from '../../games/fairweather/valley.js'

// The Weather House, as far as the short test for every puzzle does not see it: wrong answers, fingers that drag, and what is left when the story is over.
const enter=async(page,info,room,id,name,more)=>{await seed(page,{room,done:before(id),...more});await page.goto('');const g=driver(page,info);await g.idle();if(name)await g.open(name);return g}
const page1=page=>page.locator('dialog[open] h2').first(),next=page=>page.locator('dialog[open] button').first()

test('a wrong week is refused, and says what is wrong with it',async({page},info)=>{
  const g=await enter(page,info,11,'week','Board')
  await g.tiles(0,0);expect(await g.told(()=>g.tiles(7))).toContain('between Monday and Tuesday')
  // The same every day: the bell rings, the two behind the doors say what they want, and from then on it counts the flags.
  await g.tiles(0,0);expect(await g.told(()=>g.tiles(7))).toContain('Rain on Thursday')
  expect(await g.told(()=>g.tiles(7))).toMatch(/flags? go(es)? up/)
  const {done,pieces}=await g.save();expect(done.week).toBeFalsy();expect(pieces.week).toEqual([0,0,0,0,0,0,0,1])
})

// Round the middle of a part, `by` in quarters with the clock. The middle is given in the units of the part. A finger drifts outwards as it goes round something small.
for(const [room,id,name,part,middle,r,by,after] of [
  [9,'gate','Gate',0,0,.22,-1,[1,0,0,0]],
  [10,'wheel','Buckets',0,-.2,.25,1,[1,0,0,0,1]],
  [11,'week','Board',3,0,.15,-.5,[0,0,0,1,0,0,0,0]]
])test('a finger can turn the '+name.toLowerCase(),async({page},info)=>{
  const g=await enter(page,info,room,id,name),at=x=>g.game('point','part/'+id+'/tile'+part,x),[X,Y]=await at(middle),[u,v]=await at(middle+r),R=Math.max(12,Math.hypot(u-X,v-Y))
  await g.drag(...[0,.25,.5,.75,1].map(t=>{const a=-.25+t*by*Math.PI/2;const far=R*(1+1.5*t);return [X+far*Math.cos(a),Y+far*Math.sin(a)]}))
  expect((await g.save()).pieces[id]).toEqual(after)
})

test('a story that was cut short is told again, and the picnic stays',async({page},info)=>{
  const g=await enter(page,info,11,'both','Beam',{pieces:{week:[...forecast,1]}})
  expect(await g.told(()=>g.tiles(1))).toContain('cupboard')
  await g.tiles(0);await g.idle();for(const title of ['A hand wide','Outside']){await expect(page1(page)).toHaveText(title);await g.click(next(page));await g.idle()}
  await expect(page1(page)).toHaveText('The river');await page.reload();await g.idle();await expect(page1(page)).toHaveText('A hand wide')
  for(let n=0;n<8&&await next(page).isVisible();n++){await g.click(next(page));await g.idle()}
  const everybody=['Bruno','Edda','Ines','Ivo','Nils','Otis','Otto','Rosa','Signe','Tilda','Una','Wilf']
  expect(await g.game('who')).toEqual(expect.arrayContaining(everybody))
  await page.reload();await g.idle();expect(await g.game('who')).toEqual(expect.arrayContaining(everybody));expect((await g.where()).room).toBe(9)
})

test('from the inside the gate opens by itself, and Mica says why',async({page},info)=>{
  await seed(page,{room:9,done:before('gate')});await page.goto('');const g=driver(page,info);await g.idle()
  // Somebody has come over the hedge through the air.
  const [[x,z],[X,Z]]=[spots.gate,spots.house],by=t=>[x+(X-x)*t,z+(Z-z)*t]
  expect(await g.told(async()=>{await page.evaluate(([x,z])=>{window.fairweather.stand(x,z,0)},by(.33));await page.waitForTimeout(700)})).toContain('From this side it was never locked')
  expect(await page.evaluate(([x,z])=>{const {pip,world}=window.fairweather;return world.floor.route([pip.at.x,pip.at.z],[x,z],pip.at.y,.6,world.pull).left},by(-.35)),'the way out is free').toBeLessThan(1)
})
