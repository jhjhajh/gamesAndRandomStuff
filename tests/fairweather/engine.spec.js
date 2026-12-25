import {test,expect,seed,driver,before,RAIN,SUN,WIND} from './helpers.js'
import {late,stand,fine} from '../../games/fairweather/station-rules.js'

test('the first room can be played from the train to the valley',async({page},info)=>{
  await page.addInitScript(()=>{if(!sessionStorage.once){localStorage.setItem('quiet','yes');sessionStorage.once=1}})
  await page.goto('/fairweather.html');const g=driver(page,info)
  await g.skip();await expect(page.locator('dialog')).toContainText('You are Pip.');await g.press('Get off');await g.idle()
  // Down there a story page and somebody to talk to.
  expect((await g.where()).room).toBe(0);await expect(page.locator('#jars')).toBeHidden()
  await g.read('Postcard','FINE ON THURSDAY')
  expect(await g.hear(()=>g.look('Tilda'))).toContain('It is only down')
  // In by the door, and there the words of the first visit.
  await g.look('The waiting room');await expect(page.locator('dialog')).toContainText('The door falls shut behind you');await g.press('Look around')
  expect(await g.where()).toMatchObject({room:1,eyes:true})
  await g.play('late',late.steps);await expect(page.locator('#jars')).toBeVisible();await g.out()
  // The kettle, the stove, and then the drawing on the window.
  await g.play('fine',[[RAIN,0],[SUN,1]]);await g.read('Window','E R P W N')
  await g.look('Umbrella stand');expect((await g.where()).view).toBe('stand')
  await expect(g.note).toContainText('One clue still to find in this room')
  await g.play('stand',stand.steps);await g.out();expect((await g.save()).done).toMatchObject({late:true,stand:true})
  await g.play('fine',[0,[SUN,2],2,[WIND,3]])
  await g.skip();await expect(page.locator('dialog')).toContainText('It is raining on the left')
  await g.press('Look at it');await g.press('Go outside');expect((await g.where()).room).toBe(0)
  const {done,pieces}=await g.save();expect(done).toEqual({late:true,stand:true,fine:true});expect(pieces.fine).toHaveLength(7)
})
test('either of the two hooks can go up first',async({page},info)=>{
  await seed(page,{room:1,done:before('stand'),pieces:{fine:[1,1,1,0,1,0,0]}});await page.goto('/fairweather.html');const g=driver(page,info)
  await g.idle();await g.play('fine',fine.steps.slice(2));expect((await g.save()).done.fine).toBeFalsy()
  await g.look('Umbrella stand');await g.play('stand',stand.steps)
  await expect(page.locator('dialog')).toContainText('It is raining on the left');expect((await g.save()).done).toEqual({late:true,stand:true,fine:true})
})
