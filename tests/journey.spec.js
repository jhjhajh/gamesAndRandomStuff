import {test,expect,driver,seed,chapterOne,patience} from './helpers.js'
import {solutions as S} from '../games/bellweather/puzzles.js'

const upTo=(...more)=>Object.fromEntries([...chapterOne,'register','dial',...more].map(k=>[k,true]))

test('Chapters II and III, from the station to the last page',async({page,baseURL},info)=>{
  const g=driver(page,info),title=page.locator('dialog h2')
  const {read}=g
  const start=async name=>{await g.open(name);expect((await g.where()).view).not.toBe('')}
  const solved=async(n,text)=>{await expect(page.locator('#note .prize')).toContainText(text);await expect(page.locator('#tracker')).toHaveAttribute('aria-label',new RegExp(n.replace('/',' of ')));await g.out()}
  const walk=async room=>{await g.press(room);await expect(page.locator('h1')).toHaveText(room)}

  await seed(page,{room:0,done:upTo(),dusk:true})
  await page.goto(baseURL);await g.idle()
  await walk('Station')
  await g.press('Carriage, locked');await expect(g.status()).toContainText('punched ticket')
  await read('Notice');await read('Newspaper')
  await start('Ticket machine');await g.tiles(...S.ticket);await solved('1/4','Ticket punched')

  await walk('Carriage');await read('Clipboard')
  await start('Passengers');await g.tiles(...S.seats);await solved('2/4','Everyone is settled')
  // Now that everybody has a seat, they have time to talk.
  let words='';for(let part=1;part<8&&!/^“/.test(words);part++){
    await page.evaluate(()=>window.bellweather.stand(0,.9,Math.PI,0));await g.idle()
    // A passenger is found by a tap, but there is nothing to do with one.
    const spot=await page.evaluate(k=>{
      const {pokes,means}=window.bellweather,all=[]
      for(let x=8;x<innerWidth-8;x+=8)for(let y=90;y<innerHeight-90;y+=8)if(document.elementFromPoint(x,y)?.id==='world'&&!means(x,y)&&pokes(x,y)===false)all.push([x,y])
      return all[all.length*k/8|0]
    },part)
    if(spot)words=await g.hear(()=>g.at(...spot))
  }
  expect(words,'a passenger has something to say').toMatch(/^“/)
  await read('Lamp code');await start('Signal repeater')
  await expect(g.note.locator('.missing10')).toHaveCount(0)
  await g.tiles(...S.lamp);await solved('3/4','Message answered')

  await walk('Signal box');await read('Signal plan');await read('Logbook')
  await start('Lever frame')
  await g.tiles(0);await expect(g.status()).toContainText('is held')
  await g.tiles(...S.levers)
  await expect(title).toContainText('Tomorrow');await g.about('driver','The driver climbs down','Step down')
  await expect(page.locator('h1')).toHaveText('The bridge')
  await g.capture('Bridge')

  await read('Chalk marks');await read('Lifebelt')
  await start('Bridge scale');await g.tiles(...S.weights);await solved('1/3','The span is down')
  await start('Turntable');await g.tiles(...S.rings);await solved('2/3','The engine is turned')
  await read('The driver')
  await start('Nameplate');await g.tiles(...S.name)
  await expect(title).toHaveText('Wren');await g.about('address','on the front of the house','Sit with him')
  await expect(title).toHaveText('The day he kept');await expect.poll(g.who).toContain('Grandpa')
  await g.about('cab','The rain has stopped','Say goodbye')
  // He is not in the cab after that.
  await expect(title).toHaveText('Tomorrow');await g.idle();await expect.poll(g.who).not.toContain('Grandpa')
  await expect(page.locator('dialog')).toContainText('You found 3 of 8 story pages')
  await expect(page.locator('dialog')).toContainText('You never asked for a hint.')
  await g.about('mail','It is Friday','Stay a while')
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
  await g.press('Hint');await g.press('Where is that?')
  await expect(page.locator('#tracker')).toContainText('Check the stove')
  await expect(g.button('Stove')).toHaveAttribute('data-important','true')
  // Once that step is done the game goes quiet again.
  await g.read('Stove')
  await expect(page.locator('#destinations [data-important=true]')).toHaveCount(0)
})

test('story pages are kept in the clue book',async({page,baseURL},info)=>{
  const g=driver(page,info)
  await seed(page,{room:4,done:{mail:true,enter:true}})
  await page.goto(baseURL);await g.idle()
  // A page has its own number, whichever is found first.
  await g.read('Bookshelf','Story page 4 of 8')
  await page.reload();await g.idle()
  await g.press('Clue book');await g.press('Story pages 1 of 8')
  await expect(page.locator('dialog')).toContainText('4. Maintenance log')
  // The rest say which room they are in, unless that room is still ahead.
  const row=n=>page.locator('dialog .row').filter({hasText:'Page '+n})
  await expect(page.locator('dialog .row')).toHaveCount(7)
  await expect(row(1)).toContainText('Entrance hall');await expect(row(2)).toContainText('Living room')
  for(const n of [6,7,8])await expect(row(n)).toContainText('Further on')
})

test('the last of the eight pages says who wrote them',async({page,baseURL},info)=>{
  const g=driver(page,info),last='Dear Pip, you can stop writing now.'
  const found=Object.fromEntries(['letters','atlas','window','frame','paper','logbook','buoy'].map(k=>[k,['','']]))
  await seed(page,{room:4,done:upTo('ticket','seats','lamp','levers','weights','rings','name'),notes:found,dusk:true})
  await page.goto(baseURL);await g.idle()
  await g.press('Clue book');await g.press(/^Story pages/)
  await expect(page.locator('dialog')).not.toContainText(last)
  await g.press('Close')
  await g.press('Bookshelf');await expect(g.note).toContainText(last)
})

test('a machine that has to wait says what comes first',async({page,baseURL},info)=>{
  const g=driver(page,info)
  await seed(page,{room:10,done:upTo('ticket'),dusk:true})
  await page.goto(baseURL);await g.idle()
  await g.open('Signal repeater')
  expect((await g.where()).view).toBe('');await expect(g.note).toContainText('The lamp is dark')
  await page.evaluate(done=>localStorage.setItem('bellweather-1',JSON.stringify({...JSON.parse(localStorage.getItem('bellweather-1')),room:12,done})),upTo('ticket','seats','lamp','levers','weights'))
  await page.reload();await g.idle()
  // Naming her ends part one, so the bridge and the turntable have to come before it.
  await g.open('Nameplate')
  expect((await g.where()).view).toBe('');await expect(g.note).toContainText('facing the wrong way')
})

test('a wrong pull shuts the desk drawers',async({page,baseURL},info)=>{
  const g=driver(page,info)
  await seed(page,{room:4,done:{mail:true,enter:true,photos:true,pipes:true,music:true,train:true,light:true}})
  await page.goto(baseURL);await g.idle()
  await g.open('Desk')
  await g.tiles(...S.drawers.slice().reverse())
  await expect(g.status()).toContainText('slide shut')
  await expect.poll(async()=>(await g.save()).pieces.drawers.length).toBe(0)
  await g.idle()
  await g.tiles(...S.drawers)
  await expect(page.locator('#note .prize')).toContainText('Belt')
})

test('full motion: the town wakes, the train passes, and a tap skips',async({page,baseURL},info)=>{
  const g=driver(page,info),before=Object.fromEntries(chapterOne.filter(k=>k!=='final').map(k=>[k,true]))
  await page.emulateMedia({reducedMotion:'no-preference'})
  await seed(page,{room:7,done:before,dusk:true})
  await page.goto(baseURL);await g.idle()
  await g.open('Model town')
  await g.tiles(...S.dawn.slice(0,-1))
  const p=await page.evaluate(k=>window.bellweather.locate(k),'tile'+S.dawn.at(-1));await g.at(p.x,p.y)
  await expect(page.locator('body')).toHaveClass(/cinema/)
  await expect(page.locator('footer')).toBeHidden()
  await expect(async()=>{await g.at(200,300);await expect(page.locator('dialog h2')).toHaveText('The missing day',{timeout:900})}).toPass({timeout:20000*patience})
  await expect(page.locator('body')).not.toHaveClass(/cinema/)
})
