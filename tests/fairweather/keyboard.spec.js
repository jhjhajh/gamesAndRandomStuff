import {test,expect,seed,driver,before,been,RAIN} from './helpers.js'
import {stand,fine} from '../../games/fairweather/station-rules.js'

// The whole game can be played without a mouse: arrows move a ring from part to part and Enter presses what is in it. Outside a puzzle
// the same keys walk, the numbers take a jar, and Space uses whatever Pip stands in front of.
const keys=test.extend({page:async({page},use,info)=>{test.skip(info.project.name!=='laptop','keyboard play is for desktop');await use(page)}})
const typist=(page,info)=>{
  const g=driver(page,info),key=async k=>{await page.keyboard.press(k);await g.idle()}
  // The ring goes from part to part by comparing where it is with where the next one is.
  const ring=async target=>{
    for(let n=0,last='';n<24;n++){
      const {cursor}=await g.where();if(cursor===target)return
      if(!cursor){await key('ArrowRight');continue}
      const [a,b]=await page.evaluate(([c,t])=>[window.fairweather.locate(c),window.fairweather.locate(t)],[cursor,target]),dx=b.x-a.x,dy=b.y-a.y,flat=Math.abs(dx)>Math.abs(dy)
      const ways=[flat?dx>0?'ArrowRight':'ArrowLeft':dy>0?'ArrowDown':'ArrowUp',flat?dy>0?'ArrowDown':'ArrowUp':dx>0?'ArrowRight':'ArrowLeft']
      await key(last===cursor?ways[1]:ways[0]);last=cursor
    }
    throw new Error('the ring never gets to '+target)
  }
  return {g,key,ring}
}

keys('the umbrella stand with nothing but the keyboard, from the platform to the prize',async({page},info)=>{
  await seed(page,{room:0,done:before('stand')});await page.goto('');const {g,key,ring}=typist(page,info);await g.idle()
  // In by the sign over the door, and to the stand by its own.
  await page.locator('.destination:not([hidden])').filter({hasText:'The waiting room'}).focus();await key('Enter')
  expect((await g.where()).room).toBe(1);while(await page.locator('dialog[open]').isVisible())await key('Enter')
  await page.locator('.spot[title^="Umbrella stand"]').focus();await key('Enter');expect((await g.where()).view).toBe('stand')
  await expect(page.locator('#cursor')).toBeHidden();await key('ArrowRight');await expect(page.locator('#cursor')).toBeVisible()
  for(const k of ['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'])await key(k)
  expect((await g.where()).view,'arrows do not leave a puzzle').toBe('stand')
  for(const i of stand.steps){await ring('tile'+i);await key('Enter')}
  expect((await g.save()).done.stand).toBe(true)
})

keys('weather by the keys: up to the kettle, rain in the hand, and Space',async({page},info)=>{
  await seed(page,{room:1,done:before('fine')});await page.goto('');const {g,key}=typist(page,info),hint=page.locator('#use');await g.idle()
  await g.game('face','Kettle');await g.idle()
  for(let n=0;n<14&&!/Kettle/.test(await hint.isVisible()?await hint.innerText():'');n++){await page.keyboard.down('w');await page.waitForTimeout(140);await page.keyboard.up('w');await g.idle()}
  await expect(hint).toContainText('Kettle');await key(String(RAIN+1));await expect(hint).toContainText('Rain: Kettle');await key(' ')
  const start=fine.start();expect((await g.save()).pieces.fine).not.toEqual(start)
  // The same key puts the jar away again, and Escape does so too.
  await key('1');expect((await g.where()).hand).toBe(-1);await key('3');expect((await g.where()).hand).toBe(2);await key('Escape');expect((await g.where()).hand).toBe(-1)
})

keys('every button of the game has a key, and Escape comes back from all of them',async({page},info)=>{
  await seed(page,{room:0,done:before('choir'),notes:{ledger:['','']},seen:been(0,1)});await page.goto('');const {g,key}=typist(page,info),dlg=page.locator('dialog');await g.idle()
  for(const [k,words] of [['j','Notebook'],['m','Map']]){await key(k);await expect(dlg.locator('h2')).toHaveText(words);await key('Escape');await expect(dlg).toBeHidden()}
  await key('h');await expect(g.note).toBeVisible();await key('Escape');await expect(g.note).toBeHidden()
  await key('v');expect((await g.where()).eyes).toBe(true);await key('v');expect((await g.where()).eyes).toBe(false)
  await key('l');await expect(page.locator('body')).toHaveClass(/marks/);await key('l')
  // On the map the places are buttons like all others.
  await key('m');await page.locator('.map button').filter({hasText:'Station'}).focus();await key('Enter');await expect(dlg).toBeHidden();expect((await g.where()).room).toBe(0)
})
