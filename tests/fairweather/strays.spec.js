import {test,expect,seed,driver,before,been,RAIN} from './helpers.js'
import {J} from '../../games/fairweather/places.js'

// Small clouds that got lost. Each wants one small thing, by hand or out of a jar, and then sits on the chimney.
const ids=Object.keys(J.strays),home=(...not)=>Object.fromEntries(ids.filter(id=>!not.includes(id)).map(id=>[id,true]))
const seen=been(0,1,2,4,6,8,9)
test('rain floats one out from under the footbridge, and no hand does',async({page},info)=>{
  await seed(page,{room:9,done:before('choir'),seen});await page.goto('');const g=driver(page,info);await g.idle()
  const at=async()=>{await g.game('stand',20.6,-33.6,Math.atan2(-5.4,-3));await page.waitForTimeout(200);await g.idle();const p=await g.game('locate','bridge');expect(p,'it can be seen from the river bed').toBeTruthy();return [p.x,p.y]}
  const spot=await at();expect(await g.told(()=>g.at(...spot))).toContain('It lies in the dry river and waits');expect((await g.save()).strays.bridge).toBeFalsy()
  const there=await at();expect(await g.told(()=>g.pour(RAIN,there))).toContain('It thinks the river is back');expect((await g.save()).strays).toEqual({bridge:true})
  expect((await g.game('lost','bridge')).at(-1),'it is gone from there').toBe(false)
  await g.press('Notebook');await g.press('Small clouds 1 home');await expect(page.locator('dialog')).toContainText('One has gone home')
})

test('the last one is in Mica’s bag, and then there is a page and somebody who comes along',async({page},info)=>{
  await seed(page,{room:0,done:before('choir'),seen,strays:home('nap','bag')});await page.goto('');const g=driver(page,info);await g.idle()
  if(!J.strays.nap)test.skip(true,'only with the real station')
  const find=async(id,...from)=>{await g.game('stand',...from);await page.waitForTimeout(200);await g.idle();for(let n=0;n<8;n++){const p=await g.game('locate',id);if(p)return [p.x,p.y];await g.game('stand',from[0]+.5*(n+1),from[1]+.3,from[2]-.12*n);await page.waitForTimeout(200);await g.idle()}throw new Error(id+' cannot be seen')}
  expect((await g.game('lost','bag')).at(-1),'nothing in the bag yet').toBe(false)
  await g.at(...await find('nap',2.2,36.6,2.48));await g.idle();await expect(page.locator('#message')).toContainText('It had a ticket')
  await g.at(...await find('bag',-1,24,Math.PI));await expect(page.locator('dialog')).toContainText('Una counts eleven. Ivo makes it twelve.')
  await expect(page.locator('dialog .stack')).toHaveAttribute('aria-label',new RegExp(ids.length+' small clouds'));await g.press('Close');await g.idle()
  expect(Object.keys((await g.save()).strays).sort()).toEqual([...ids].sort())
})

test('whatever one of them sits in answers to an empty hand, before and after it has gone home',async({page},info)=>{
  test.slow();const inJars=ids.filter(id=>J.strays[id][1]!=='tap');expect(inJars.length).toBeGreaterThan(4)
  for(const strays of [{},home()]){
    await seed(page,{room:0,done:before('week'),seen,strays});await page.goto('');const g=driver(page,info);await g.idle()
    for(const id of inJars){
      // From all round, until there is a clear view of it. Only the one in the stove pipe is indoors.
      await g.game('visit',id==='flue'?1:9);await g.idle();const [x,y,z,,shown]=await g.game('lost',id);if(!shown)continue
      let at;for(let n=0;n<40&&!at;n++){
        const a=n*Math.PI/4,r=2.6+(n>>3)*1.5;await g.game('stand',x+r*Math.sin(a),z+r*Math.cos(a),a+Math.PI);await g.idle()
        at=await page.evaluate(([x,y,z,id,touch])=>{const {spot,means}=window.fairweather,at=spot(x,y,z);return at&&document.elementFromPoint(at[0],at[1])?.tagName==='CANVAS'&&[id,id==='well'?'tracks':id].includes(means(at[0],at[1],touch))&&at},[x,y,z,id,g.mobile])
      }
      expect(at,id+' can be seen from somewhere').toBeTruthy()
      const said=await g.told(()=>g.at(at[0],at[1])),{view,focus}=await g.where();expect(said||view||focus,id+' answers').toBeTruthy()
      if(view||focus){await page.keyboard.press('Escape');await g.idle()}
    }
  }
})
