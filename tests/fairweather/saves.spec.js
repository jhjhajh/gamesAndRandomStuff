import {test,expect,seed,driver,before,been,built} from './helpers.js'
import {J} from '../../games/fairweather/places.js'

// Players keep saves for a long time. Old, broken or missing ones, and those of the first game, must still open the game.
const once=test.extend({page:async({page},use,info)=>{test.skip(info.project.name!=='laptop','what is saved does not depend on the screen');await use(page)}})
// Opens the page with exactly this text in the browser's storage, under the names of the two games.
const opens=async(page,texts)=>{
  await page.evaluate(t=>{localStorage.clear();localStorage.setItem('quiet','yes');for(const k in t)localStorage.setItem(k,t[k])},texts);await page.reload()
}
const begin=async(page,info)=>{await seed(page,{});await page.goto('');const g=driver(page,info);await g.idle();return g}

const broken={
  'cut off':'{"room":','a word':'"hello"','a number':'7','nothing':'null','a list':'[1,2]',
  'a room that does not exist':'{"room":42,"started":true,"done":{"late":true}}','a room that is no number':'{"room":"hall","started":true}',
  'the house before the gate':'{"room":10,"started":true,"done":{"late":true}}','the valley before the door':'{"room":4,"started":true,"done":{}}',
  'every field of the wrong kind':'{"room":1,"started":true,"done":5,"notes":[],"pieces":"no","seen":7,"strays":"all","help":null,"at":"here","hinted":{}}'
}
once('broken saves, and saves from nowhere, start a game that can be played',async({page},info)=>{
  const g=await begin(page,info)
  for(const [name,raw] of Object.entries(broken)){
    await opens(page,{'fairweather-1':raw});await g.idle()
    const {room,view}=await g.where();expect([0,1],name).toContain(room);expect(view,name).toBe('')
  }
})

once('half a puzzle that does not fit is laid out again, and what was solved stays',async({page},info)=>{
  const g=await begin(page,info),done=before('gate')
  for(const pieces of [{late:[99,-1,'x']},{stand:'?',fine:null},{stand:[0,1,2,3,4,0,0,0,0]},{fine:[1,1,1,0,1,0,'on']},Object.fromEntries(J.ids.map(id=>[id,[7,7,7,7,7,7,7,7]]))]){
    await opens(page,{'fairweather-1':JSON.stringify({room:9,started:true,done,pieces,at:[1e9,0],seen:been(9)})});await g.idle()
    expect((await g.save()).done).toEqual(done);expect((await g.where()).room).toBe(9)
    const {pip:{at}}=await page.evaluate(()=>({pip:{at:window.fairweather.pip.at.toArray()}}));expect(Math.hypot(...at)).toBeLessThan(120)
  }
})

test('a puzzle left half way, a clue and a small cloud are still there when the game is opened again',async({page},info)=>{
  await seed(page,{room:1,done:before('stand'),strays:{bridge:true}});await page.goto('');const g=driver(page,info);await g.idle()
  await g.read('Ledger','Five umbrellas');await g.look(J.names.stand);await g.hit('tile0','tile3','tile5')
  const {pieces,notes}=await g.save();expect(pieces.stand.slice(0,6)).toEqual([3,1,2,0,4,1]);await g.press('Back')
  await page.reload();await g.idle();const now=await g.save()
  expect(now.pieces.stand).toEqual(pieces.stand);expect(Object.keys(now.notes).sort()).toEqual(Object.keys(notes).sort())
  await g.press('Notebook');await expect(page.locator('dialog')).toContainText('The ledger');await g.press(/^Small clouds/)
  await expect(page.locator('dialog')).toContainText('One has gone home. It sits on the chimney of the Weather House.')
})

once('the first game is only asked whether it is over, and its save stays as it was',async({page},info)=>{
  const g=await begin(page,info),first=JSON.stringify({room:7,done:{mail:true,calendar:true},notes:{}})
  for(const [text,words] of [[first,'Nils oiled the points'],[JSON.stringify({room:1,done:{mail:true}}),'You are Pip.'],['{"done":',"You are Pip."]]){
    await opens(page,{'bellweather-1':text});await g.skip();await expect(page.locator('dialog')).toContainText(words)
    await g.press('Get off');await g.press('Find somebody');await g.idle()
    expect(await page.evaluate(()=>localStorage.getItem('bellweather-1'))).toBe(text);expect((await g.save()).started).toBe(true)
  }
})

once('the game runs when storage is blocked',async({page},info)=>{
  await page.addInitScript(()=>Object.defineProperty(window,'localStorage',{get(){throw new DOMException('blocked','SecurityError')}}))
  await page.goto('');const g=driver(page,info);await g.skip();await g.press('Get off');await g.press('Find somebody');await g.idle()
  await g.press('Menu');await expect(page.locator('dialog')).toContainText('Keep this tab open')
})

once('a browser too old for the game says so',async({page,baseURL})=>{
  test.skip(!built(baseURL),'only the packed page looks for this before it starts')
  await page.addInitScript(()=>{delete window.FontFace});await page.goto('')
  await expect(page.getByRole('alert')).toBeInViewport({ratio:1});await expect(page.getByRole('alert')).toContainText('too old')
})
