import {test,expect} from '@playwright/test'

test.beforeEach(async({page,baseURL})=>{
  if(new URL(baseURL).hostname==='games.invalid'){
    await page.route(baseURL,r=>r.fulfill({path:'dist/bellweather.html',contentType:'text/html'}))
  }
})
test('mute interrupts scheduled notes, persists, and re-enables',async({page,baseURL})=>{
  // Monitor the actual Web Audio output connections without reading the game state.
  await page.addInitScript(()=>{
    const active=new Set()
    const {connect,disconnect}=AudioNode.prototype
    window.audioProbe={starts:0,active:0}
    AudioNode.prototype.connect=function(...args){
      const value=connect.apply(this,args)
      if(args[0] instanceof AudioDestinationNode){
        active.add(this)
        window.audioProbe.active=active.size
        window.audioProbe.starts++
      }
      return value
    }
    AudioNode.prototype.disconnect=function(...args){
      const value=disconnect.apply(this,args)
      active.delete(this)
      window.audioProbe.active=active.size
      return value
    }
  })
  await page.goto(baseURL)
  const button=name=>page.getByRole('button',{name,exact:true})
  await button('Explore the garden').click({timeout:30000})
  const probe=()=>page.evaluate(()=>window.audioProbe)
  await expect.poll(async()=>(await probe()).starts).toBeGreaterThan(0)
  await button('Mute sound').click()
  await expect(button('Enable sound')).toBeVisible()
  expect((await probe()).active).toBe(0)
  await page.reload()
  await button('Journal').click()
  await button('Close').click()
  expect(await probe()).toEqual({starts:0,active:0})
  await button('Enable sound').click()
  await expect(button('Mute sound')).toBeVisible()
  expect((await probe()).starts).toBeGreaterThan(0)
})

test('Chapter I and secret ending through visible controls',async({page,baseURL},info)=>{
  const mobile=info.project.name==='phone'
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  const button=name=>page.getByRole('button',{name,exact:typeof name==='string'})
  const click=async target=>mobile?target.tap():target.click()
  const press=name=>click(button(name))
  const ready=()=>expect(page.locator('#world')).toHaveAttribute('aria-busy','false')
  const step=async name=>{await press(name);await ready()}
  const xy=async (x,y)=>mobile?page.touchscreen.tap(x,y):page.mouse.click(x,y)
  const grid=async (xs,ys,ids)=>{
    for(const n of ids)await xy(xs[n%xs.length],ys[Math.floor(n/xs.length)])
  }
  const rotate=async()=>{await step('Rotate right');await step('Rotate right')}
  const walk=async destination=>{
    if(!await button(destination).isVisible())await rotate()
    await step(destination)
    await expect(page.locator('h1')).toHaveText(destination)
  }
  const clue=async name=>{
    await step(name);await click(page.locator('#action'))
    await expect(page.locator('dialog')).toBeVisible()
    await press('Close');await step('Room')
  }
  const start=async name=>{
    console.log(info.project.name,name)
    await step(name);await click(page.locator('#action'));await ready()
    await press('Journal')
    await expect(page.locator('dialog .instruction')).toBeVisible()
    await expect(page.locator('dialog .missing10')).toHaveCount(0)
    await press('Continue')
  }
  const done=async n=>{
    await expect(page.locator('#tracker')).toContainText(n+'/9')
    await expect(page.locator('#back')).toBeHidden()
    await expect(page.locator('#message.reward')).toContainText(['House key','Reel','Winder','Prism','Bulb','Illuminated ledger','Belt','Workshop unlocked'][n-1])
    if(n===1)await capture('Key reward')
    await ready()
  }
  const capture=async name=>info.attach(name,{body:await page.screenshot(),contentType:'image/png'})
  const post=ids=>mobile?grid([96,162,228,294],[442],ids):grid([531,657,784,910],[440],ids)
  await page.goto(baseURL)
  await button('Explore the garden').waitFor({timeout:30000})
  await step('Explore the garden')
  await press('Mute sound')
  await page.reload()
  await ready()
  await expect(button('Enable sound')).toBeVisible()
  await clue('House sign');await rotate();await clue('Roof tiles');await rotate()
  await start('Postbox')
  await post([3,3]);await press(/Undo/);await press(/Undo/)
  await post([1,2,0,3]);await done(1)
  await press('House key');await walk('Entrance hall');await walk('Living room')
  await expect(button('Enable sound')).toBeVisible()
  await clue('Armchair');await walk('Entrance hall')
  await start('Family album')
  await grid(mobile?[70,153,237,320]:[396,612,828,1044],mobile?[422]:[403],[0,1,1,3,2,3])
  await done(2);await walk('Kitchen');await clue('Stove');await start('Sink')
  await capture('Inlet and outlet')
  const xs=mobile?[103,149,195,241,287]:[543,631,720,809,897]
  const ys=mobile?[380,424,468]:[323,407,491]
  await grid(xs,ys,[1,3,2,3,2,3,1,3,3,3,3,1,2,1,3].flatMap((n,i)=>Array(n).fill(i)))
  await grid(mobile?[46,344]:[434,1006],[ys[1]],[0,0,1,1,1,1]);await done(3)
  await walk('Bedroom');await clue('Pillow');await start('Music box')
  await press('Winder')
  const wind=()=>mobile?xy(195,446):xy(720,450)
  await wind();await wind();await ready()
  const keys=ids=>grid(mobile?[106,150,195,240,284]:[548,634,720,806,892],mobile?[420]:[399],ids)
  await keys([3])
  await capture('Open music box')
  await (mobile?xy(195,318):xy(720,205))
  await expect(button('Open lid')).toBeVisible()
  await ready()
  await capture('Closed music box')
  await step('Open lid')
  await step('Close lid')
  await (mobile?xy(195,420):xy(720,399))
  await expect(button('Close lid')).toBeVisible()
  await ready()
  await keys([3,0,2,1,1])
  await done(4);await walk('Entrance hall');await walk('Living room')
  await start('Railway')
  await grid(mobile?[92,195,298]:[523,720,917],mobile?[354,422,490]:[273,403,533],[3,6,7,4,1,2,5,8])
  await done(5);await walk('Study');await start('Mirror')
  await press('Prism');await (mobile?xy(80,367):xy(498,296))
  await capture('Mirror before split')
  await grid(mobile?[139,195,251]:[613,720,827],mobile?[366,422,478]:[296,403,510],[0,0,1,3,3,4,4,6,6])
  await done(6);await start('Desk')
  await grid(mobile?[65,325]:[470,970],mobile?[413,438,463]:[386,434,481],[1,2,5])
  await done(7);await walk('Entrance hall');await walk('Bedroom');await walk('Attic')
  await clue('Film crates');await start('Projector')
  const hub=()=>mobile?xy(125,364):xy(585,291)
  const play=()=>mobile?xy(316,479):xy(953,513)
  await press('Reel');await hub();await press('Bulb');await (mobile?xy(85,478):xy(508,510))
  await press('Belt');await (mobile?xy(305,478):xy(932,510))
  // The lever becomes clickable on the frame after the belt is fitted.
  if(!mobile)await expect.poll(async()=>{await page.mouse.move(953,513);return page.locator('#hover').textContent()}).toBe('Play film')
  else await page.waitForTimeout(1500)
  await play();await expect(page.getByRole('status')).toContainText('Thread all six')
  await hub();await grid(mobile?[137,195,253]:[608,720,832],mobile?[451,508]:[459,568],[3,0,1,4,5,2])
  await play();await done(8);await step('✓ Projector')
  await capture('Wall projection');await step('Room')
  await walk('Study');await walk('Workshop');await start('Clock tower')
  const roofs=ids=>grid(mobile?[97,195,293]:[532,720,908],mobile?[349,424,499]:[263,406,550],ids)
  await roofs([0,1,3,5,6,8]);await expect(page.getByRole('status')).toContainText('Dusk restored')
  await roofs([0,2,3,5,6,8]);await press('Listen closer');await press('Turn the cylinder')
  await expect(page.locator('dialog h2')).toHaveText('Chapter I complete')
  await capture('Chapter complete')
  await press(/The seventh delivery/);await step('Try the postbox')
  await post([1,1,3,2,3,3])
  await expect(page.locator('dialog h2')).toHaveText('The eighth postcard')
  await capture('Secret ending')
  await press('Keep exploring')
  await press('Menu');await press('Chapter progress')
  await expect(page.locator('.earned')).toHaveCount(9)
  await press('Return');await press('Menu');await press('Restart chapter');await press('Start over')
  await expect(button('Explore the garden')).toBeVisible()
  await step('Explore the garden')
  await expect(page.locator('#tracker')).toContainText('0/9')
  expect(errors).toEqual([])
})

test('Chapter II prologue in the clock tower',async({page,baseURL},info)=>{
  const mobile=info.project.name==='phone'
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  // Start from a save where Chapter I is complete.
  const done=Object.fromEntries(['mail','enter','photos','pipes','music','train','light','drawers','film','final'].map(k=>[k,true]))
  await page.addInitScript(s=>{if(!sessionStorage.seeded){localStorage.setItem('bellweather-1',s);localStorage.setItem('quiet','yes');sessionStorage.seeded=1}},
    JSON.stringify({room:7,done,notes:{},pieces:{},items:[],started:true,physical:true,v8:true,linked:true,fitted:{},dusk:true,turned:true}))
  await page.goto(baseURL)
  const button=name=>page.getByRole('button',{name,exact:typeof name==='string'})
  const click=async target=>mobile?target.tap():target.click()
  const press=name=>click(button(name))
  const ready=()=>expect(page.locator('#world')).toHaveAttribute('aria-busy','false')
  const step=async name=>{await press(name);await ready()}
  const xy=async (x,y)=>mobile?page.touchscreen.tap(x,y):page.mouse.click(x,y)
  await expect(page.locator('#tracker')).toContainText('Climb the clock tower')
  await step('Wall clock');await click(page.locator('#action'))
  await expect(page.locator('h1')).toHaveText('Clock tower')
  await expect(page.locator('#brand')).toContainText('Chapter II')
  for(const name of ['Register','Bell chart']){
    await step(name);await click(page.locator('#action'))
    await expect(page.locator('dialog')).toBeVisible()
    await press('Close');await step('Room')
  }
  await step('Tower bells');await click(page.locator('#action'));await ready()
  const bells=ids=>Promise.all([]).then(async()=>{for(const i of ids)await xy(mobile?60+54*i:460+104*i,mobile?395:355)})
  await bells([0,0,0,0])
  await expect(page.getByRole('status')).toContainText('out of tune')
  await press('Undo');await press('Undo');await press('Undo');await press('Undo')
  await bells([2,4,5,1])
  await expect(page.locator('dialog h2')).toHaveText('Chapter II · The Register')
  await press('To be continued')
  await expect(page.locator('#tracker')).toContainText('Prologue complete')
  expect(errors).toEqual([])
})
