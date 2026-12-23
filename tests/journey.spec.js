import {test,expect,driver,seed,chapterOne} from './helpers.js'
import {solutions as S} from '../games/bellweather/puzzles.js'

const upTo=(...more)=>Object.fromEntries([...chapterOne,'register','dial',...more].map(k=>[k,true]))

test('Chapters II and III, from the station to the last page',async({page,baseURL},info)=>{
  const g=driver(page,info),title=page.locator('dialog h2')
  const read=async(name,close='Close')=>{await g.press(name);await g.click(page.locator('#action'));await expect(page.locator('dialog')).toBeVisible();await g.press(close);await g.press('Room')}
  const start=async name=>{await g.press(name);await g.click(page.locator('#action'));await g.idle();expect((await g.where()).view).not.toBe('')}
  const solved=async(n,text)=>{await expect(page.locator('#message.reward')).toContainText(text);await expect(page.locator('#tracker')).toHaveAttribute('aria-label',new RegExp(n.replace('/',' of ')));await g.idle()}
  const walk=async room=>{await g.press(room);await expect(page.locator('h1')).toHaveText(room)}

  await seed(page,{room:0,done:upTo(),dusk:true})
  await page.goto(baseURL);await g.idle()
  await walk('Station')
  await g.press('Carriage, locked');await expect(g.status()).toContainText('punched ticket')
  await read('Notice');await read('Newspaper')
  await start('Ticket machine');await g.tiles(...S.ticket);await solved('1/4','Ticket punched')

  await walk('Carriage');await read('Clipboard')
  await start('Passengers');await g.tiles(...S.seats);await solved('2/4','Everyone is settled')
  await read('Lamp code');await start('Signal repeater')
  // The journal writes the flashes down once the whole message has played.
  await expect(g.status()).toContainText('flashes written down',{timeout:30000})
  await g.press('Journal');await expect(page.locator('dialog .missing10')).toHaveCount(0);await g.press('Continue')
  await g.tiles(...S.lamp);await solved('3/4','Message answered')

  await walk('Signal box');await read('Signal plan');await read('Logbook')
  await start('Lever frame')
  await g.tiles(0);await expect(g.status()).toContainText('is held')
  await g.tiles(...S.levers)
  await expect(title).toContainText('Tomorrow');await g.press('Step down')
  await expect(page.locator('h1')).toHaveText('The bridge')
  await g.capture('Bridge')

  await read('Chalk marks');await read('Lifebelt')
  await start('Bridge scale');await g.tiles(...S.weights);await solved('1/3','The span is down')
  await start('Turntable');await g.tiles(...S.rings);await solved('2/3','The engine is turned')
  await read('The driver')
  await start('Nameplate');await g.tiles(...S.name)
  await expect(title).toHaveText('Wren');await g.press('Sit with him')
  await expect(title).toHaveText('The day he kept');await g.press('Say goodbye')
  await expect(title).toHaveText('Tomorrow')
  await expect(page.locator('dialog')).toContainText('You found 3 of 8 story pages')
  await expect(page.locator('dialog')).toContainText('You never asked for a hint.')
  await g.press('Stay a while')
  await expect(page.locator('body')).toHaveClass(/morning/)
  await expect(page.locator('#tracker')).toHaveAttribute('aria-label',/Chapter IV/)
  await g.capture('Tomorrow')
  // The finished save loads again into the same morning.
  await page.reload();await g.idle()
  await expect(page.locator('body')).toHaveClass(/morning/)
})

test('guidance waits until it is asked for',async({page,baseURL},info)=>{
  const g=driver(page,info)
  await seed(page,{room:3,done:{mail:true,enter:true,photos:true}})
  await page.goto(baseURL);await g.idle()
  await expect(page.locator('#tracker')).toContainText('Learn what Grandpa left behind')
  await expect(page.locator('#destinations [data-important=true]')).toHaveCount(0)
  await g.press('Hint');await g.press('Mark it in the room')
  await expect(page.locator('#tracker')).toContainText('Check the stove')
  await expect(g.button('Stove')).toHaveAttribute('data-important','true')
  // Once that step is done the game goes quiet again.
  await g.press('Stove');await g.click(page.locator('#action'));await g.press('Close');await g.press('Room')
  await expect(page.locator('#destinations [data-important=true]')).toHaveCount(0)
})

test('story pages are kept in the journal',async({page,baseURL},info)=>{
  const g=driver(page,info)
  await seed(page,{room:4,done:{mail:true,enter:true}})
  await page.goto(baseURL);await g.idle()
  await g.press('Bookshelf');await g.click(page.locator('#action'))
  await expect(page.locator('dialog')).toContainText('Story page 1 of 8')
  await g.press('Close');await g.press('Room')
  await page.reload();await g.idle()
  await g.press('Journal');await g.press('Story pages 1 of 8')
  await expect(page.locator('dialog')).toContainText('Maintenance log')
})

test('a wrong pull shuts the desk drawers',async({page,baseURL},info)=>{
  const g=driver(page,info)
  await seed(page,{room:4,done:{mail:true,enter:true,photos:true,pipes:true,music:true,train:true,light:true}})
  await page.goto(baseURL);await g.idle()
  await g.press('Desk');await g.click(page.locator('#action'));await g.idle()
  await g.tiles(...S.drawers.slice().reverse())
  await expect(g.status()).toContainText('slide shut')
  await expect.poll(async()=>(await g.save()).pieces.drawers.length).toBe(0)
  await g.idle()
  await g.tiles(...S.drawers)
  await expect(page.locator('#message.reward')).toContainText('Belt')
})

test('full motion: the town wakes, the train passes, and a tap skips',async({page,baseURL},info)=>{
  const g=driver(page,info),before=Object.fromEntries(chapterOne.filter(k=>k!=='final').map(k=>[k,true]))
  await page.emulateMedia({reducedMotion:'no-preference'})
  await seed(page,{room:7,done:before,dusk:true})
  await page.goto(baseURL);await g.idle()
  await g.press('Model town');await g.click(page.locator('#action'));await g.idle()
  await g.tiles(...S.dawn.slice(0,-1))
  const p=await page.evaluate(k=>window.bellweather.locate(k),'tile'+S.dawn.at(-1));await g.at(p.x,p.y)
  await expect(page.locator('body')).toHaveClass(/cinema/)
  await expect(page.locator('footer')).toBeHidden()
  await expect(async()=>{await g.at(200,300);await expect(page.locator('dialog h2')).toHaveText('The missing day',{timeout:900})}).toPass({timeout:20000})
  await expect(page.locator('body')).not.toHaveClass(/cinema/)
})
