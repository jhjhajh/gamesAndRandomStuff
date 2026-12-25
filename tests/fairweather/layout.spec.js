import {test,expect,seed,driver,before,been,SNOW} from './helpers.js'
import {J} from '../../games/fairweather/places.js'

// Everything has to fit and nothing may lie on top of anything else, from a small phone to a wide screen: on foot, close up, in a puzzle, on every page.
const sizes={laptop:{'wide screen 1920×1080':[1920,1080],'tablet 820×1180':[820,1180]},phone:{'small phone 360×640':[360,640],'phone sideways 844×390':[844,390]}}
const parts=['#here','nav','.bar','#note','#message','#jars','#use','#stick','#destinations button']
const problems=page=>page.evaluate(parts=>{
  const W=innerWidth,H=innerHeight,boxes=[],out=[],d=document.querySelector('dialog[open]')
  for(const part of parts)for(const el of document.querySelectorAll(part)){
    const s=getComputedStyle(el),r=el.getBoundingClientRect()
    if(el.closest('[hidden]')||s.display==='none'||s.visibility==='hidden'||+s.opacity<.05||r.width<2||r.height<2)continue
    if(r.left<-.5||r.top<-.5||r.right>W+.5||r.bottom>H+.5)out.push(part+' leaves the screen: '+[r.left,r.top,r.right,r.bottom].map(Math.round))
    boxes.push([el.title||el.getAttribute('aria-label')||el.textContent.trim().slice(0,24)||part,r])
  }
  if(!d)for(let i=0;i<boxes.length;i++)for(let j=i+1;j<boxes.length;j++){
    const [a,A]=boxes[i],[b,B]=boxes[j],x=Math.min(A.right,B.right)-Math.max(A.left,B.left),y=Math.min(A.bottom,B.bottom)-Math.max(A.top,B.top)
    if(x>1&&y>1)out.push(a+' overlaps '+b+' by '+Math.round(x)+' × '+Math.round(y))
  }
  if(d){
    const r=d.getBoundingClientRect();if(r.top<0||r.bottom>H||r.left<0||r.right>W)out.push('the page leaves the screen')
    if(d.scrollWidth>d.clientWidth+1)out.push('the page is wider than it can show')
    for(const b of d.querySelectorAll('button'))if(b.scrollWidth>b.clientWidth+1)out.push('the words of a button do not fit: '+b.textContent.trim())
  }
  return out
},parts)

for(const project in sizes)for(const [name,[width,height]] of Object.entries(sizes[project]))test('everything fits · '+name,async({page},info)=>{
  test.skip(info.project.name!==project,'two sizes for each kind of screen')
  await page.setViewportSize({width,height});const g=driver(page,info),check=async at=>expect(await problems(page),at).toEqual([])
  await seed(page,{room:1,done:before('fine'),marks:true,seen:been(0,1)});await page.goto('');await g.idle();await check('in a room')
  await g.look('Ledger');await expect(g.note).toBeVisible();await check('a clue');await g.press('Back')
  await g.jar(SNOW);await check('a jar in the hand');await g.jar(-1)
  await g.press('Hint');await check('a hint');if(await page.locator('ol.help li').count()<2)await g.press(await g.button('Another hint').isVisible()?'Another hint':'Hint')
  await g.press('Show the answer');await check('the whole hint');await g.press('Close')
  for(const [open,title] of [['Menu',/./],['Notebook','Notebook'],['Map','Map']]){await g.press(open);await expect(page.locator('dialog h2')).toHaveText(title);await check(open);await page.keyboard.press('Escape');await g.idle()}
  await g.press('Menu');await g.press('Controls');await check('the controls');await page.keyboard.press('Escape')
  // Out of doors, with every sign and pin switched on.
  await g.go(0);while(await page.locator('dialog[open]').isVisible()){await check('a story');await g.click(page.locator('dialog[open] button').first());await g.idle()}
  await check('on the platform');await g.game('stand',-9.4,14,2.6);await page.waitForTimeout(300);await g.idle();await check('on the way down')
})

test('a puzzle leaves room for its paper and its buttons',async({page},info)=>{
  await seed(page,{room:1,done:before('stand')});await page.goto('');const g=driver(page,info);await g.idle()
  await g.look(J.names.stand);await expect(g.note).toBeVisible();expect(await problems(page)).toEqual([])
  // Every part can be hit where it is.
  const hidden=await page.evaluate(()=>Array.from({length:10},(_,i)=>'tile'+i).filter(k=>!window.fairweather.locate(k)));expect(hidden).toEqual([])
})

// The button that begins a puzzle again can have a long name, and on a phone the row along the top is full.
test('at every puzzle the buttons along the top have room on a phone',async({page},info)=>{
  test.skip(info.project.name!=='phone','a laptop has room')
  const g=driver(page,info),ids=J.ids.filter(id=>!J.afield.has(id)),seen=been(...J.rooms.keys())
  // Every time the page is opened it is about the next puzzle.
  await page.addInitScript(states=>{const n=+(sessionStorage.n||0);sessionStorage.n=n+1;localStorage.setItem('fairweather-1',states[n]);localStorage.setItem('quiet','yes')},ids.map(id=>JSON.stringify({room:J.locations[id],done:before(id),pieces:{},notes:{},started:true,poured:9,seen})))
  for(const id of ids){
    await page.setViewportSize({width:360,height:640});await page.goto('');await g.idle();await g.game('approach',id);await g.idle();expect((await g.where()).view,id).toBe(id)
    expect(await problems(page),id).toEqual([]);for(const [width,height] of [[390,844],[430,932]]){await page.setViewportSize({width,height});await g.idle();expect(await problems(page),id+' at '+width).toEqual([])}
  }
})

test('on the map every name can be read wherever Pip stands, and a tap goes there',async({page},info)=>{
  const g=driver(page,info),done=before('week');await seed(page,{room:9,done,seen:been(...J.rooms.keys())});await page.goto('');await g.idle()
  const names=()=>page.evaluate(()=>{
    const all=[...document.querySelectorAll('.map span')].map(s=>[s.textContent,s.getBoundingClientRect()]),m=document.querySelector('.map').getBoundingClientRect(),me=document.querySelector('.map .me').getBoundingClientRect(),out=[]
    all.forEach(([a,r],i)=>{
      if(r.left<m.left-1||r.right>m.right+1||r.top<m.top-1||r.bottom>m.bottom+1)out.push(a+' leaves the map by '+[m.left-r.left,r.right-m.right,m.top-r.top,r.bottom-m.bottom].map(Math.round))
      if(Math.min(r.right,me.right)-Math.max(r.left,me.left)>4&&Math.min(r.bottom,me.bottom)-Math.max(r.top,me.top)>4)out.push('Pip stands on '+a)
      for(const [b,q] of all.slice(i+1))if(r.left<q.right-1&&q.left<r.right-1&&r.top<q.bottom-1&&q.top<r.bottom-1)out.push(a+' lies on '+b)
    })
    return [all.length,out]
  })
  for(const [x,z] of [[-2,8],[0,25],[-37,10],[-30,-46],[28,-55],[37,8],[-6,-1],[0,-12],[-47,1]]){
    await g.game('stand',x,z,0);await g.idle();await page.locator('#map').click();expect(await names(),x+', '+z).toEqual([10,[]]);await page.keyboard.press('Escape');await g.idle()
  }
  for(const [name,room] of [['Rain garden',2],['Tea hut',5],['Weather House',10],['Sunny cove',8]]){
    await g.press('Map');await g.click(page.locator('.map button').filter({hasText:name}));await g.idle();expect((await g.where()).room,name).toBe(room)
    while(await page.locator('dialog[open]').isVisible()){await g.click(page.locator('dialog[open] button').first());await g.idle()}
    if((await g.where()).room!==room)await g.go(room)
  }
})

test('the map keeps to itself what Pip has not seen, and lights a lamp where something is left to do',async({page},info)=>{
  await seed(page,{room:0,done:{late:true,stand:true},seen:been(0,1)});await page.goto('');const g=driver(page,info);await g.idle()
  await g.press('Map');const places=page.locator('.map button');await expect(places).toHaveCount(1);await expect(places).toHaveAttribute('aria-label','Station, something to do');await expect(page.locator('.map .lamp')).toHaveCount(1)
  await page.keyboard.press('Escape');await g.press('Hint');await page.locator('#map').click();await expect(places).toHaveAttribute('aria-label',/the hint leads there/)
})
