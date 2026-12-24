import {test,expect,driver} from './helpers.js'
import {puzzles,story} from './answers.js'

// Something no number can be made of.
const uncountable={toString:1,valueOf:1}

// Players keep saves for a long time. Old, damaged or missing storage must
// still open the game.
const load=async(page,baseURL,raw)=>{
  await page.addInitScript(r=>{if(!sessionStorage.seeded){localStorage.setItem('bellweather-1',r);sessionStorage.seeded=1}},raw)
  await page.goto(baseURL)
}

test('a save from before the physical puzzles still loads',async({page,baseURL},info)=>{
  const g=driver(page,info)
  await load(page,baseURL,JSON.stringify({room:2,started:true,done:{mail:true,enter:true,photos:true,music:true},notes:{},pieces:{music:[1,2]},items:['Reel','Prism']}))
  await g.idle()
  await expect(page.locator('h1')).toHaveText('Living room')
  await expect(page.locator('#tracker')).toHaveAttribute('aria-label',/3 of 9/)
  const s=await g.save()
  expect(s.physical).toBe(true)
  expect(s.fitted.Winder).toBe(true)
})

for(const [name,raw] of [['damaged','{"room":'],['not a save','"hello"'],['impossible room',JSON.stringify({room:42,done:{},started:true})],['tower too early',JSON.stringify({room:8,done:{mail:true},started:true})],['indoors before the door',JSON.stringify({room:3,done:{mail:true},started:true})],['workshop before the film',JSON.stringify({room:7,done:{mail:true,enter:true},started:true})],['bridge too early',JSON.stringify({room:12,done:{mail:true,enter:true,final:true,dial:true},started:true})],['a room that is no number','{"room":{"toString":1,"valueOf":1},"done":{"mail":true},"started":true}'],['fractional room',JSON.stringify({room:1.5,done:{mail:true,enter:true},started:true})]]){
  test('starts cleanly from a save: '+name,async({page,baseURL},info)=>{
    const g=driver(page,info)
    await load(page,baseURL,raw)
    await expect(page.locator('h1')).toHaveText(/A Letter for Nobody|Front garden/)
    await g.idle()
    expect((await g.where()).room).toBe(0)
  })
}

// Rules change between versions, and so do the names of things. What no longer fits is let go, and the rest is kept.
test('starts from a save with parts that no longer fit',async({page,baseURL},info)=>{
  const g=driver(page,info)
  await load(page,baseURL,JSON.stringify({room:1,started:true,physical:true,v8:true,linked:true,done:{mail:true,enter:true},notes:{},items:['Reel','Brass nose'],fitted:{},
    pieces:{photos:'upside down',pipes:[1],music:[2,3],train:{at:4},light:null,drawers:[1.5],film:[uncountable]}}))
  await g.idle()
  await expect(page.locator('h1')).toHaveText('Entrance hall')
  await expect(page.locator('#inventory')).toHaveAttribute('aria-label','Tools carried: 1')
  expect((await g.save()).pieces).toEqual({music:[2,3]})
})

// Nobody edits a save by hand, but a browser can lose half of one.
for(const [name,odd] of [['text everywhere',{at:'here',post:'all of it',valves:'9',fitted:'yes',help:7,seen:true,sides:3,berth:'the moon',delivery:{},notes:[],pieces:'gone'}],
  ['far out at sea',{at:[4e6,-900,0,2],post:{0:5,1:'x',cap:2}}],['names that every object has',{items:['constructor','toString','Reel','Reel',null,'__proto__'],notes:{constructor:['<img src=x>',''],toString:['',''],mail:['<b>x</b>','<img src=x>']}}],['nowhere at all',{at:[null,1,2,3],post:[1,2,1]}],['things that cannot be counted with',{sides:{0:uncountable},help:{mail:uncountable,enter:'x'},hints:uncountable,wound:uncountable,seen:{1:uncountable}}]]){
  test('starts from a save with things in it that make no sense: '+name,async({page,baseURL},info)=>{
    const g=driver(page,info)
    await load(page,baseURL,JSON.stringify({room:0,started:true,turned:true,physical:true,v8:true,linked:true,done:{mail:true,enter:true},items:[],...odd}))
    await g.idle();await expect(page.locator('h1')).toHaveText('Front garden')
    const {post,items,notes}=await g.save();expect(Object.values(post).every(v=>v===1||v===2)).toBe(true);expect(post.cap).toBeUndefined()
    // What is kept comes from the game's own words, not from the save.
    expect(items.every(k=>k==='Reel')&&items.length<2).toBe(true);expect(JSON.stringify(notes)).not.toMatch(/<img|<b>|"(constructor|toString)"/)
    // Pip stands in the garden, and can walk.
    const at=await page.evaluate(()=>window.bellweather.pip.at.toArray());expect(Math.hypot(at[0]+28,at[2]-10)).toBeLessThan(9)
    expect((await g.walk(.5,()=>page.keyboard.down('w'),()=>page.keyboard.up('w'))).gone).toBeGreaterThan(.45)
  })
}

const all=Object.entries(puzzles),third=Math.ceil(all.length/3)
for(const [i,part] of ['first','second','last'].entries())test('a puzzle left half way is still half way when the game is opened again · '+part+' third',async({page,baseURL},info)=>{
  test.skip(info.project.name!=='laptop','what is saved does not depend on the screen')
  const g=driver(page,info),found={Reel:'photos',Winder:'pipes',Prism:'music',Bulb:'train',Belt:'drawers'}
  await load(page,baseURL,'{}')
  for(const [id,[name,room,taps]] of all.slice(i*third,(i+1)*third)){
    const done=Object.fromEntries(story.slice(0,story.indexOf(id)).map(k=>[k,true]))
    await page.evaluate(s=>localStorage.setItem('bellweather-1',s),JSON.stringify({room,done,notes:{},pieces:{thursday:true},items:Object.keys(found).filter(k=>done[found[k]]),
      fitted:{},started:true,turned:true,physical:true,v8:true,linked:true,seen:Object.fromEntries(Array.from({length:19},(_,i)=>[i,true]))}))
    await page.reload();await g.idle()
    await g.press(name)
    await g.hit(...taps.slice(0,Math.ceil(taps.length/2)))
    const before=(await g.save()).pieces[id];expect(before,id+' has been started').toBeTruthy()
    await page.reload();await g.idle()
    expect((await g.save()).pieces[id],id+' after a reload').toEqual(before)
  }
})

test('the game runs when storage is blocked',async({page,baseURL},info)=>{
  await page.addInitScript(()=>Object.defineProperty(window,'localStorage',{get(){throw new DOMException('blocked','SecurityError')}}))
  const g=driver(page,info)
  await page.goto(baseURL)
  await g.button('Explore the garden').click({timeout:30000})
  await g.idle()
  await expect(page.locator('#tracker')).toHaveAttribute('aria-label',/0 of 9/)
})

test('a browser too old for the game says so',async({page,baseURL})=>{
  test.skip(new URL(baseURL).hostname!=='games.invalid','only the packed page has to be unpacked first')
  await page.addInitScript(()=>{delete window.DecompressionStream})
  await page.goto(baseURL)
  await expect(page.getByRole('alert')).toBeInViewport({ratio:1})
  await expect(page.getByRole('alert')).toContainText('too old')
  await expect(page.getByRole('button')).toHaveCount(0)
})
