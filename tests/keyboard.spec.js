import {test,expect,driver,seed} from './helpers.js'
import {solutions as S} from '../games/bellweather/puzzles.js'

// Puzzles can be played without a pointer: arrows move a ring between parts
// and Enter presses the one under it.
test('the postbox with the keyboard only',async({page,baseURL},info)=>{
  test.skip(info.project.name!=='laptop','keyboard play is for desktop')
  const g=driver(page,info)
  await seed(page,{room:0,done:{},notes:{rear:['',''],address:['','']}})
  await page.goto(baseURL);await g.idle()
  const key=async k=>{await page.keyboard.press(k);await g.idle()}
  const open=async name=>{
    await g.button(name).focus();await key('Enter')
    await page.locator('#action').focus();await key('Enter')
    expect((await g.where()).view).not.toBe('')
  }
  // Walk the ring to a part by comparing where it is with where the target is.
  const goTo=async target=>{
    for(let n=0;n<16;n++){
      const {cursor}=await g.where()
      if(cursor===target)return
      if(!cursor){await key('ArrowRight');continue}
      const [a,b]=await page.evaluate(([c,t])=>[window.bellweather.locate(c),window.bellweather.locate(t)],[cursor,target])
      const dx=b.x-a.x,dy=b.y-a.y
      await key(Math.abs(dx)>Math.abs(dy)?(dx>0?'ArrowRight':'ArrowLeft'):(dy>0?'ArrowDown':'ArrowUp'))
    }
    throw new Error('cursor never reached '+target)
  }
  const play=async ids=>{for(const i of ids){await goTo('tile'+i);await key('Enter')}}

  await open('Postbox')
  await expect(page.locator('#cursor')).toBeHidden()
  await key('ArrowRight')
  await expect(page.locator('#cursor')).toBeVisible()
  await play(S.mail)
  await expect(page.locator('#message.reward')).toContainText('House key')
  await expect(page.locator('#cursor')).toBeHidden()
  expect((await g.save()).done.mail).toBe(true)
})

test('arrow keys inside a puzzle no longer leave it',async({page,baseURL},info)=>{
  test.skip(info.project.name!=='laptop','keyboard play is for desktop')
  const g=driver(page,info)
  await seed(page,{room:1,done:{mail:true,enter:true},notes:{chair:['','']},items:['Reel']})
  await page.goto(baseURL);await g.idle()
  await g.press('Family album');await g.click(page.locator('#action'));await g.idle()
  for(const k of ['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'])await page.keyboard.press(k)
  await g.idle()
  expect((await g.where()).view).toBe('photos')
  await page.keyboard.press('Escape');await g.idle()
  expect((await g.where()).view).toBe('')
})
