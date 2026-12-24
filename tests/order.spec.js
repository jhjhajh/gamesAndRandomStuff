import {test,expect,driver,seed} from './helpers.js'
import {J} from '../games/bellweather/chapters.js'
import {puzzles} from './answers.js'

// Someone who wanders off and does things out of turn must still be able to finish. The order is shuffled
// from a fixed seed, so a failure replays exactly. ORDER_SEED tries another one.
// This proves that nothing stays shut for good. That the clues can still be seen when a puzzle is opened
// early is for each chapter's own test.

test('the game can be finished in any order',async({page,baseURL},info)=>{
  test.skip(info.project.name!=='laptop','the order does not depend on the screen')
  let r=Number(process.env.ORDER_SEED||20261223)
  const below=n=>{r=Math.imul(r^r>>>15,1|r)+0x6d2b79f5>>>0;return r%n}
  const shuffled=a=>{for(let i=a.length;i-->1;){const j=below(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
  const g=driver(page,info),close=page.locator('dialog[open] button').first()
  await seed(page,{room:1,done:{mail:true,enter:true},seen:Object.fromEntries(J.rooms.map((_,i)=>[i+9,true]))})
  await page.goto(baseURL);await g.idle()

  const shown=async name=>{if((await g.where()).wild){const there=await page.evaluate(n=>window.bellweather.face(n),name);await g.idle();return there}for(let side=0;side<4;side++){if(await page.evaluate(n=>window.bellweather.find(n),name))return true;await g.press('Rotate right')}return false}
  // Walks up to one puzzle and works it, with the last story read. Says why when that cannot be done yet, and nothing when it is solved.
  const hitch=async id=>{
    const [name,room,taps]=puzzles[id]
    await g.idle()
    await page.evaluate(n=>{const s=JSON.parse(localStorage.getItem('bellweather-1'));localStorage.setItem('bellweather-1',JSON.stringify({...s,room:n,at:undefined,telling:''}))},room)
    await page.reload();await g.idle()
    if((await g.save()).room!==room)return 'its room is shut'
    if(!await shown(name))return 'is nowhere in sight'
    await g.press(name)
    while(await close.isVisible()){await g.click(close);await g.idle()}
    if((await g.where()).view!==id)return 'does not open'
    const reset=g.button('Reset');if(await reset.isVisible())await g.press('Reset')
    await g.hit(...taps)
    await page.waitForFunction(k=>window.bellweather.save().done[k],id,{timeout:3000}).catch(()=>{})
    // A slow machine can take longer than that over one picture. This waits until it has an answer.
    const {done,pieces}=await g.save();return done[id]?'':'is still at '+JSON.stringify(pieces[id])
  }
  const order=[]
  for(let left;(left=Object.keys(puzzles).filter(k=>!order.includes(k))).length;){
    const roads=await page.evaluate(d=>window.bellweather.roads(d),(await g.save()).done),open=new Set([1])
    for(const room of open)for(const to of roads[room]?.stands||[])open.add(to)
    let next;const not=[]
    for(const id of shuffled(left.filter(k=>open.has(puzzles[k][1])))){const why=await hitch(id);if(!why){next=id;break}not.push(id+' '+why)}
    expect(next,'something can still be solved after '+order.join(', ')+'. Tried: '+(not.join('; ')||'nothing')+'. Left: '+left.join(', ')).toBeTruthy()
    order.push(next)
  }
})
