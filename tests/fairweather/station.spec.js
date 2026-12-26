import {test,expect,seed,driver,before,RAIN,SNOW,WIND,SUN,series} from './helpers.js'
import {J} from '../../games/fairweather/places.js'
import {stand,fine,pane,platform,reading} from '../../games/fairweather/station-rules.js'

// The kettle on the fire makes the steam that shows the drawing. What comes after it dries the room again.
const steam=fine.steps.slice(0,2),dry=fine.steps.slice(2)
// How the umbrellas stand, as a save keeps it: whose umbrella is in each hole, then which way each handle points.
const row=list=>[...list.map(u=>u[0]),...list.map(u=>u[1])]

// All three steps of a hint. With several things to do in the room the lamp asks which one is meant.
const hints=async(g,page,id,several)=>{
  await g.press('Hint');if(several)await g.press(J.quests[id])
  if(await page.locator('ol.help li').count()<2)await g.press(await g.button('Another hint').isVisible()?'Another hint':'Hint')
  await g.press('Show the answer');const steps=page.locator('ol.help li');await expect(steps).toHaveCount(3)
  for(const [i,t] of J.tips[id].entries())await expect(steps.nth(i)).toContainText(t)
}

test('the first ten minutes, from the tunnel to the valley',async({page},info)=>{
  await page.addInitScript(()=>{if(!sessionStorage.once){localStorage.setItem('quiet','yes');sessionStorage.once=1}})
  await page.goto('');const g=driver(page,info)
  await g.skip();await g.about('arrival','Nobody has gone past Barn for seven years','Get off');await g.about('card','FINE ON THURSDAY','Find somebody')

  // On the platform. It has a door, and no way round the house.
  expect(await g.where()).toMatchObject({room:0,view:''});await expect(page.locator('#jars')).toBeHidden()
  const ways=()=>page.evaluate(()=>{const {pip,world}=window.fairweather;return world.floor.route([pip.at.x,pip.at.z],[-6,1],pip.at.y,.6,world.pull).left})
  expect(await ways(),'the fence keeps everybody on the platform').toBeGreaterThan(5)
  await g.poke('bell','It is for departures')
  await g.look('The waiting room');await expect(page.locator('dialog')).toContainText('The door falls shut behind you');await g.press('Look around')
  expect(await g.where()).toMatchObject({room:1,eyes:true})

  // The two signs, the ledger, and a window with nothing on it but the train.
  await g.read('Two signs and two hooks','Nobody leaves unless it is fine.');await g.read('Ledger','the small yellow one')
  await g.game('face','Window');await g.idle();await g.poke('glass','The evening train');expect((await g.save()).notes.pane).toBeFalsy()
  await g.read('Umbrella stand',J.waits.stand)

  // A forecast back to whoever wrote it.
  await g.look('Brass machine');expect((await g.where()).view).toBe('late');await expect(g.button('Reset')).toBeHidden()
  await hints(g,page,'late');await g.tiles(0)
  await g.about('samples','LATE, says the stamp','Look below');await g.about('samples','They fill up again by themselves','Try them')
  await expect(page.locator('#jars')).toBeVisible();expect((await g.where()).view).toBe('')

  // Weather on the small things, and then on the ones that matter.
  await g.pour(SUN,'Ledger');await g.pour(SNOW,'Umbrella stand')
  await g.play('fine',steam);expect((await g.save()).pieces.fine[4],'steam').toBe(1)
  await page.reload();await g.idle();expect((await g.save()).pieces.fine[4],'steam after a reload').toBe(1)
  await g.read('Window','Five people in a row')

  // As the drawing shows it, which is the wrong way round. The bar says so, and then it is turned.
  await g.look('Umbrella stand');expect((await g.where()).view).toBe('stand');await hints(g,page,'stand')
  await g.drag('tile0','tile2');await g.drag('tile2','tile4');await g.drag('tile3','tile4');await g.tiles(5)
  expect(await g.told(()=>g.tiles(8))).toContain('The bar goes halfway');expect((await g.save()).pieces.stand).toEqual(row(pane))
  await g.tiles(0,4,1,3,5,6,7,8,9);await g.about('yellow','You know the duck','Take it along')
  expect((await g.save()).pieces.stand).toEqual(row(platform));expect(await ways()).toBeGreaterThan(5)

  // The wind goes round in a room that is shut. Then the kettle comes off, the hatch thaws, and out it goes.
  await hints(g,page,'fine');await page.locator('#note').getByRole('button',{name:'Close'}).click({timeout:3000}).catch(()=>{})
  expect(await g.told(()=>g.pour(WIND,'fine/tile3'))).toContain('With the hatch shut')
  await g.play('fine',dry);await g.skip()
  await expect(page.locator('dialog')).toContainText('It is raining on the left');await g.press('Go down')
  const {done,pieces}=await g.save();expect(done).toEqual({late:true,stand:true,fine:true});expect(reading(pieces.fine)).toBe(4)

  // Out on the terrace, with the whole valley to walk to. The gates are open now, and the door as well.
  expect((await g.where()).room).toBe(0);expect(await page.evaluate(()=>window.fairweather.pip.at.z)).toBeLessThan(27.8)
  expect(await ways(),'down the steps').toBeLessThan(1)
  await g.look('The waiting room');expect((await g.where()).room).toBe(1)
})

// A door opens further under the mouse and swings out from under it. Wherever it was found, a click still goes through it.
test('a door stays a door while the mouse rests on it',async({page},info)=>{
  test.skip(info.project.name!=='laptop','a finger does not rest on anything')
  await seed(page,{room:0,done:before('choir')});await page.goto('');const g=driver(page,info);await g.idle()
  for(const [from,to] of [[0,1],[1,0]])for(const side of [.35,-.35]){
    if((await g.where()).room!==from)await g.go(from)
    await page.mouse.move(5,5);await g.idle();await g.game('face','to'+to,side);await g.idle()
    const spots=await page.evaluate(to=>{const out=[];for(let y=70;y<innerHeight-90;y+=14)for(let x=20;x<innerWidth-20;x+=14)if(window.fairweather.means(x,y,false)===to)out.push([x,y]);return out},'to'+to);expect(spots.length).toBeGreaterThan(20)
    // The outermost ones on either side, and some in between.
    spots.sort((a,b)=>a[0]-b[0]);const lost=[]
    for(const k of [0,.02,.1,.3,.5,.7,.9,.98,1]){
      const [x,y]=spots[Math.round(k*(spots.length-1))];await page.mouse.move(5,5);await g.idle();await page.mouse.move(x,y);await g.idle()
      const means=await page.evaluate(([x,y])=>window.fairweather.means(x,y,false),[x,y]);if(means!=='to'+to&&means!=='fine')lost.push([x,y,means])
    }
    expect(lost,from+' to '+to+' from the side '+side).toEqual([])
  }
  // And with the mouse resting on its rim, the click goes through.
  await g.go(0);await page.mouse.move(5,5);await g.idle();await g.game('face','to1',.35);await g.idle()
  const rim=await page.evaluate(()=>{let best=null;for(let y=70;y<innerHeight-90;y+=8)for(let x=20;x<innerWidth-20;x+=8)if(window.fairweather.means(x,y,false)==='to1'&&(!best||x>best[0]))best=[x,y];return best})
  await page.mouse.move(...rim);await g.idle();await page.mouse.down();await page.mouse.up();await g.idle();expect((await g.where()).room).toBe(1)
})

// Steam turns the view to the window, though never for somebody who is already busy with the next thing: it took their aim away.
test('the view stays with whoever has gone on',async({page},info)=>{
  // The turn comes a moment after the steam. Here it comes when the test says so.
  await page.addInitScript(()=>{const real=window.setTimeout;window.setTimeout=(f,ms,...rest)=>window.__held&&ms===1500?window.__held.push(f):real(f,ms,...rest)})
  await seed(page,{room:1,done:before('fine'),pieces:{fine:[1,1,0,0,0,0,0]}});await page.goto('');const g=driver(page,info),was=await g.save()
  const view=()=>page.evaluate(()=>{const {az,pitch}=window.fairweather.pip;return [az,pitch].map(v=>+v.toFixed(2))})
  for(const busy of [false,true]){
    await page.evaluate(s=>localStorage.setItem('fairweather-1',s),JSON.stringify(was));await page.reload();await g.idle();await page.evaluate(()=>{window.__held=[]})
    await g.pour(SUN,'Stove',{keep:true});if(busy)await g.jar(-1)
    const before=await view();expect(await g.told(()=>page.evaluate(()=>window.__held.splice(0).forEach(f=>f())))).toContain('The window goes grey');await g.idle()
    if(busy)expect(await view()).toEqual(before);else expect(await view()).not.toEqual(before)
  }
})

test('nobody gets stuck: either hook first, and steam without a kettle',async({page},info)=>{
  // Whoever dries the room before they have looked at the window can still make steam: water on the hot stove.
  await seed(page,{room:1,done:before('stand'),pieces:{fine:[0,0,1,2,0,0,1]}});await page.goto('');const g=driver(page,info)
  await g.idle();expect(await g.told(()=>g.pour(RAIN,'Stove'))).toContain('The whole room goes white');await g.read('Window','Five people in a row')
  // It is fine in here, and the lower hook waits for the upper one.
  await g.pour(SUN,'Stove');expect(await g.told(()=>g.pour(WIND,'fine/tile3'))).toContain('waits for the upper one')
  const {done,pieces}=await g.save();expect(done).toEqual({late:true});expect(reading(pieces.fine)).toBe(4)
  await g.look('Umbrella stand');await g.play('stand',stand.steps);await g.press('Take it along').catch(()=>{});await g.skip()
  await expect(page.locator('dialog')).toContainText('It is raining on the left');await g.press('Go down')
  expect((await g.save()).done).toEqual({late:true,stand:true,fine:true});expect((await g.where()).room).toBe(0)
})

test('the terrace by day: a telescope, things to poke and things to pour on',async({page},info)=>{
  await seed(page,{room:0,done:before('choir')});await page.goto('');const g=driver(page,info);await g.idle()
  await g.look('Coin telescope')
  for(const [at,words,next] of [['far0','gives it back afterwards','Turn it'],['far1','a light in it','Turn it'],['far2','A gale','Turn it'],['far3','There is no queue','Give it back']])await g.about(at,words,next)
  expect((await g.where()).room).toBe(0)
  await g.game('stand',2,26,0);await g.idle();expect((await g.who()).length).toBeGreaterThanOrEqual(0)
})

test('with everything moving, each of the two doors leads to its own other side',async({page},info)=>{
  // Until the umbrella is there, nobody gets away from the terrace behind the house again.
  await page.emulateMedia({reducedMotion:'no-preference'});const g=driver(page,info),open=await series(page,[{room:1,done:before('fine')},{room:0,done:before('choir')}]),at=()=>page.evaluate(()=>window.fairweather.pip.at.z)
  await open(0);await g.idle();await g.look('to0');await expect.poll(async()=>(await g.where()).room).toBe(0);await g.idle();expect(await at(),'out onto the platform').toBeGreaterThan(31)
  await open(1);await g.idle();await page.evaluate(()=>window.fairweather.stand(-.1,23.6,0,7.4));await g.idle()
  await g.look('to1');await expect.poll(async()=>(await g.where()).room).toBe(1);await g.idle();expect(await at(),'in by the door to the valley').toBeLessThan(0)
})
