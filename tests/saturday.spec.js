import {test,expect,driver,seed,chapterOne} from './helpers.js'
import {J} from '../games/bellweather/chapters.js'
import {solutions as S,stakes,rocks,brassStart} from '../games/bellweather/saturday-rules.js'

const HARBOUR=15,DOME=16
const order=[...chapterOne,'register','dial',...J.ids]
const before=id=>Object.fromEntries(order.slice(0,order.indexOf(id)).map(k=>[k,true]))
const seen=Object.fromEntries(Array.from({length:19},(_,i)=>[i,true]))
const save=(room,goal,more={})=>({room,done:before(goal),dusk:true,seen,...more})

test('Chapter V, from low water to the Friday boat',async({page,baseURL},info)=>{
  const g=driver(page,info),title=page.locator('dialog h2')
  const read=async(name,text)=>{await g.open(name);await expect(page.locator('dialog')).toContainText(text);await g.press('Close');await g.press('Back')}
  const start=async(name,view)=>{await g.open(name);expect((await g.where()).view).toBe(view)}
  const solved=async(n,text)=>{await expect(page.locator('#message.reward')).toContainText(text);await expect(page.locator('#tracker')).toHaveAttribute('aria-label',new RegExp(n+' of 4'));await g.idle()}
  const pieces=async id=>(await g.save()).pieces[id]

  await seed(page,save(HARBOUR,'buoys',{seen:{13:true}}))
  await page.goto(baseURL);await g.idle()
  await expect(title).toContainText('Low Water')
  await expect(page.locator('dialog')).toContainText('three of his own anchors')
  await g.press('Go down to the sand')
  await g.capture('Harbour')
  // The way up the Hill is there to see, and shut.
  await g.press('The light, locked')
  await expect(g.status()).toContainText('until the boat is afloat')
  await expect(page.locator('h1')).toHaveText('The harbour')

  await read('Sounding notes','There are seven rocks')
  await start('Channel','buoys')
  // A stake shows which squares it counts and never takes a buoy itself.
  const stake=Number(Object.keys(stakes)[0]),clear=[0,2,5].find(i=>!rocks.includes(i))
  await g.tiles(stake);expect((await pieces('buoys'))[stake]).toBe(0)
  // One tap for a buoy, two for clear water, three to put it back.
  for(const mark of [1,2,0]){await g.tiles(clear);expect((await pieces('buoys'))[clear]).toBe(mark)}
  // Seven buoys with one in the wrong place are not an answer.
  await g.tiles(clear,...S.buoys.slice(1))
  expect((await g.save()).done.buoys).toBeUndefined()
  await g.press('Reset');expect((await pieces('buoys')).every(v=>v===0)).toBe(true)
  await g.tiles(...S.buoys);await solved(1,'The rocks are marked')

  await start('Moorings','ropes')
  await g.tiles(0,3);expect(await pieces('ropes')).not.toEqual(J.fresh.ropes())
  expect((await g.save()).done.ropes).toBeUndefined()
  await g.press('Reset');expect(await pieces('ropes')).toEqual(J.fresh.ropes())
  await g.tiles(...S.ropes)
  await expect(title).toHaveText('The one with the boat')
  await expect(page.locator('dialog')).toContainText('He must have done them in the dark')
  await g.press('Continue')
  await read('Old timbers','Due for inspection, Friday')
  await g.capture('Afloat')

  await g.press('The light')
  await expect(title).toContainText('The light');await g.press('Sit down')
  await expect(page.locator('h1')).toHaveText('The light')
  await g.capture('Dome')
  // Edda has not found north yet, so the lamp can wait.
  await start('Harbour lamp','shadow');await g.tiles(0)
  await expect(g.status()).toContainText('North first')
  expect(await pieces('shadow')).toEqual(brassStart)
  await g.press('Back')

  await read('Almanac','The brightest star rises first')
  await start('Star chart','stars')
  // Only the brightest star will do to begin with, and a line needs a line on the chart to follow.
  await g.tiles(0);expect(await pieces('stars')).toEqual([])
  await g.tiles(6,7);expect(await pieces('stars')).toEqual([6,7])
  await g.tiles(0);expect(await pieces('stars')).toEqual([6,7])
  await g.tiles(7);expect(await pieces('stars')).toEqual([6])
  await g.press('Reset')
  await g.tiles(...S.stars);await solved(3,'North is found')

  await read('Diary','seventy-six years')
  await read('Harbour lights','A wren, tail up')
  await start('Harbour lamp','shadow')
  await g.tiles(1);expect((await pieces('shadow'))[1]).toBe(brassStart[1]+1)
  expect((await g.save()).done.shadow).toBeUndefined()
  await g.press('Reset')
  await g.tiles(...S.shadow)
  await expect(title).toHaveText('The one who counts things');await g.press('Turn the light')
  await expect(title).toHaveText('The Friday boat')
  await expect(page.locator('dialog')).toContainText('You’re exactly the same');await g.press('Continue')
  await expect(page.locator('dialog')).toContainText('Otto');await g.press('Continue')
  await expect(title).toHaveText('Rosa’s letter');await g.press('Go down to the harbour')
  await expect(page.locator('h1')).toHaveText('The harbour')
  await g.capture('The Friday boat')

  // It is all still there after a reload, and the way back to town is open.
  await page.reload();await g.idle()
  expect((await g.save()).done).toMatchObject({buoys:true,ropes:true,stars:true,shadow:true})
  await g.press('The light');await expect(page.locator('h1')).toHaveText('The light')
  await g.press('The harbour');await expect(page.locator('h1')).toHaveText('The harbour')
  await g.press('Post office');await expect(page.locator('h1')).toHaveText('Post office')
})

test('every part of Low Water can be tapped on the smallest phone',async({page,baseURL},info)=>{
  test.skip(info.project.name!=='phone','a phone is the hard case')
  const g=driver(page,info)
  await page.setViewportSize({width:360,height:640})
  await page.goto(baseURL)
  const parts={buoys:[HARBOUR,'Channel',25],ropes:[HARBOUR,'Moorings',7],stars:[DOME,'Star chart',11],shadow:[DOME,'Harbour lamp',3]}
  for(const [id,[room,name,n]] of Object.entries(parts)){
    await page.evaluate(s=>localStorage.setItem('bellweather-1',s),JSON.stringify({pieces:{},items:[],notes:{},physical:true,v8:true,linked:true,fitted:{},started:true,turned:true,...save(room,id)}))
    await page.reload();await g.idle()
    await g.open(name)
    for(let i=0;i<n;i++)expect(await page.evaluate(k=>window.bellweather.locate(k),'tile'+i),id+' part '+i).not.toBeNull()
    await g.capture(name)
  }
})

test('full motion: the boat rights itself and the Friday boat comes in',async({page,baseURL},info)=>{
  const g=driver(page,info),title=page.locator('dialog h2'),body=page.locator('body')
  await page.emulateMedia({reducedMotion:'no-preference'})
  const last=async(name,taps)=>{
    await g.open(name);await g.tiles(...taps.slice(0,-1))
    const p=await page.evaluate(k=>window.bellweather.locate(k),'tile'+taps.at(-1));await g.at(p.x,p.y)
  }
  await seed(page,save(HARBOUR,'ropes'))
  await page.goto(baseURL);await g.idle()
  await last('Moorings',S.ropes)
  await expect(body).toHaveClass(/cinema/)
  await expect(title).toHaveText('The one with the boat',{timeout:30000})
  await expect(body).not.toHaveClass(/cinema/)

  await page.evaluate(s=>localStorage.setItem('bellweather-1',s),JSON.stringify({pieces:{},items:[],notes:{},physical:true,v8:true,linked:true,fitted:{},started:true,turned:true,...save(DOME,'shadow')}))
  await page.reload();await g.idle()
  await last('Harbour lamp',S.shadow)
  // The letter is read before the light goes round, and a tap ends the scene early.
  await expect(title).toHaveText('The one who counts things',{timeout:30000});await g.click(g.button('Turn the light'))
  await expect(body).toHaveClass(/cinema/)
  await expect(async()=>{await g.at(200,300);await expect(title).toHaveText('The Friday boat',{timeout:900})}).toPass({timeout:20000})
  await expect(body).not.toHaveClass(/cinema/)
  await expect(page.locator('dialog')).toContainText('one suitcase')
})
