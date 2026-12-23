import {test,expect,driver,seed} from './helpers.js'
import {J} from '../games/bellweather/chapters.js'
import * as first from '../games/bellweather/puzzles.js'
import * as friday from '../games/bellweather/friday-rules.js'
import * as saturday from '../games/bellweather/saturday-rules.js'
import * as spareday from '../games/bellweather/spareday-rules.js'

// Someone who wanders off and does things out of turn must still be able to finish. The order is shuffled
// from a fixed seed, so a failure replays exactly. ORDER_SEED tries another one.
// This proves that nothing stays shut for good. That the clues can still be seen when a puzzle is opened
// early is for each chapter's own test.
const S=Object.assign({},...[first,friday,saturday,spareday].map(m=>m.solutions))
const tiles=list=>list.map(n=>'tile'+n)
const puzzles={
  photos:['Family album',1],train:['Railway',2],pipes:['Sink',3,[...S.pipeTurns.flatMap((n,i)=>Array(n).fill('tile'+i)),...S.valves.map(n=>'tile'+(15+n))]],
  light:['Mirror',4,['Prism',...tiles(S.light)]],drawers:['Desk',4],music:['Music box',5,['Winder','tile5',...tiles(S.music)]],
  film:['Projector',6,['Reel','Bulb','Belt','tile7',...tiles(S.film),'tile6']],final:['Model town',7,tiles([...S.dusk,...S.dawn])],
  register:['Tower bells',8],dial:['Tower clock',8],...Object.fromEntries(J.ids.map(id=>[id,[J.names[id],J.locations[id]]]))
}

test('the game can be finished in any order',async({page,baseURL},info)=>{
  test.skip(info.project.name!=='laptop','the order does not depend on the screen')
  let r=Number(process.env.ORDER_SEED||20261223)
  const below=n=>{r=Math.imul(r^r>>>15,1|r)+0x6d2b79f5>>>0;return r%n}
  const shuffled=a=>{for(let i=a.length;i-->1;){const j=below(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
  const g=driver(page,info),close=page.locator('dialog[open] button').first()
  await seed(page,{room:1,done:{mail:true,enter:true},seen:Object.fromEntries(J.rooms.map((_,i)=>[i+9,true]))})
  await page.goto(baseURL);await g.idle()

  const shown=async name=>{for(let side=0;side<4;side++){if(await page.evaluate(n=>window.bellweather.find(n),name))return true;await g.press('Rotate right')}return false}
  // Walks up to one puzzle and works it. False when the game says not yet.
  const works=async id=>{
    const [name,room,taps=tiles(S[id])]=puzzles[id]
    await g.idle()
    await page.evaluate(n=>{const s=JSON.parse(localStorage.getItem('bellweather-1'));localStorage.setItem('bellweather-1',JSON.stringify({...s,room:n}))},room)
    await page.reload();await g.idle()
    if((await g.save()).room!==room||!await shown(name))return false
    await g.press(name)
    while(await close.isVisible()){await g.click(close);await g.idle()}
    if((await g.where()).view!==id)return false
    const reset=g.button('Reset');if(await reset.isVisible())await g.press('Reset')
    await g.hit(...taps)
    return page.waitForFunction(k=>window.bellweather.save().done[k],id,{timeout:3000}).then(()=>true,()=>false)
  }
  const order=[]
  for(let left;(left=Object.keys(puzzles).filter(k=>!order.includes(k))).length;){
    const roads=await page.evaluate(d=>window.bellweather.roads(d),(await g.save()).done),open=new Set([1])
    for(const room of open)for(const to of roads[room]?.stands||[])open.add(to)
    let next
    for(const id of shuffled(left.filter(k=>open.has(puzzles[k][1]))))if(await works(id)){next=id;break}
    expect(next,'something can still be solved after '+order.join(', ')+'. Left: '+left.join(', ')).toBeTruthy()
    order.push(next)
  }
})
