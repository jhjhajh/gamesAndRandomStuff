import {test,expect,driver,seed,chapterOne,eyes} from './helpers.js'
import {solutions as S,fresh,homes,loaves,HOLE,LETTER,PIECE,SQUARE,SIDE,gearAnswer,gearOther,cellsOf,placesFor,stops,ovenMoves,beams,touching} from '../games/bellweather/friday-rules.js'

// Chapter IV, Friday's Post: the post office (13) and the mill (14).
const before=[...chapterOne,'register','dial','ticket','seats','lamp','levers','weights','rings','name'],ids=['sorting','stamps','gears','oven']
const state=(room,solved=0,more={})=>({room,done:Object.fromEntries([...before,...ids.slice(0,solved)].map(k=>[k,true])),dusk:true,pieces:{},seen:{13:true,14:true,15:true},...more})
// The swaps that turn one order of the gears into another, as pairs of taps.
const swaps=(from,to)=>{const a=from.slice();return to.flatMap((g,i)=>{const was=a[i];if(was===g)return [];a[a.indexOf(g)]=was;a[i]=g;return [[was,g]]})}

function chapter(page,info){
  const g=driver(page,info),title=page.locator('dialog h2'),heading=page.locator('h1')
  const start=async(name,id)=>{await g.open(name);expect((await g.where()).view).toBe(id)}
  const solved=async n=>{await expect(page.locator('#tracker')).toHaveAttribute('aria-label',new RegExp('Chapter IV, '+n+' of 4'));await g.idle()}
  const walk=async room=>{await g.press(room);await expect(heading).toHaveText(room)}
  // Shut a story page. The room only hears of it on the next frame, and then it moves back to the middle.
  const shut=async button=>{
    await g.press(button)
    await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));await g.idle()
  }
  const says=async(name,words)=>{await g.press(name);await expect(g.status()).toContainText(words);await expect(page.locator('dialog')).toBeHidden()}
  // Listen while tapping, because what people say does not stay up for long.
  const hears=async(words,...tiles)=>{await g.tiles(...tiles.slice(0,-1));await Promise.all([expect(g.status()).toContainText(words),g.tiles(tiles.at(-1))])}
  const pieces=async id=>(await g.save()).pieces[id]
  // What has been put right for good in the room you are in.
  const mended=()=>page.evaluate(()=>window.bellweather.mended())
  // Whether something can be tapped from any side of the room.
  const inSight=async name=>{for(let i=0;i<4;i++){if(await page.evaluate(n=>!!window.bellweather.find(n),name))return true;await g.press('Rotate right')}return false}
  // Come back to a room with so many of the four puzzles solved, and their stories read.
  const visit=async(room,done)=>{
    await page.evaluate(s=>localStorage.setItem('bellweather-1',JSON.stringify({...JSON.parse(localStorage.getItem('bellweather-1')),...s})),state(room,done,{telling:''}))
    await page.reload();await g.idle()
  }
  const {about,who}=g,lit=tag=>page.evaluate(t=>window.bellweather.lit(t),tag)
  return {g,title,heading,start,solved,walk,shut,says,hears,pieces,mended,inSight,visit,about,lit,who}
}

test('Chapter IV, from the garden gate to the last letter',async({page,baseURL},info)=>{
  const {g,title,heading,start,solved,walk,shut,says,hears,pieces,mended,inSight,about,who}=chapter(page,info),story=words=>expect(page.locator('dialog')).toContainText(words)
  const at=async id=>{expect((await g.where()).view).toBe(id);await g.press('Back')}
  await seed(page,state(0,0,{seen:{}}))
  await page.goto(baseURL);await g.idle()
  await walk('Post office')
  await expect(title).toContainText('Friday’s Post');await shut('Squeeze inside')
  await g.capture('Post office');await expect.poll(mended).toEqual({})

  // The drawer is shut and the mill is locked until there is something to carry.
  await g.press('The mill, locked');await expect(g.status()).toContainText('no stamps on them')
  expect(await inSight('Stamp drawer')).toBe(false)
  await says('Mica','He did not ask my route book')
  await says('Seven years of letters','leans a little further')
  await g.read('Parcel','one child’s mitten')
  await g.read('Route book','Nobody lives at the Well')
  await start('Pigeonholes','sorting')
  await expect(g.note).toContainText('halfway down the line')
  // Every letter in the wrong hole, and Mica says so.
  await hears('Read them to me again',...[0,1,2,3].flatMap(i=>[i,HOLE+i]))
  await g.press('Reset');expect(await pieces('sorting')).toEqual(fresh.sorting())
  await g.tiles(...S.sorting)
  // The button does what it says.
  await expect(title).toHaveText('Thursdays only');await about('mica','This is a Friday','Open the stamp drawer');await at('stamps');await solved(1)
  await expect.poll(mended).toEqual({'stamp drawer':1})

  await says('Mica','Is this what they are like')
  await g.read('Rate card','a penny a stop from Home')
  await start('Stamp drawer','stamps')
  // Three in a row to each letter uses up the sheet, but not one letter has what it needs.
  const [a,b,c,d,...rest]=[...Array(LETTER).keys()].flatMap(i=>Array(Math.floor(i/PIECE)+1).fill(i))
  await hears('Three to a letter',a,b,c,d);await hears('going to come back',...rest)
  await g.press('Reset')
  await g.tiles(...S.stamps)
  await expect(title).toHaveText('Next stop, the Mill');await about('sideDoor','holds the door','To the mill')
  await expect(heading).toHaveText('The mill')
  await expect(title).toContainText('Wilf overslept');await shut('Look at the bits');await at('gears')
  await g.capture('The mill');await expect.poll(mended).toEqual({})

  // The oven is behind the dough until the mill has turned.
  expect(await inSight('Oven')).toBe(false)
  await says('The dough','takes it back')
  await says('Wilf','only meant to double')
  await g.read('Door post','in newer pencil, there is a P')
  await g.read('Chalk marks','Fast flour is burnt flour')
  await start('Mill gears','gears')
  await hears('That’s toast',...swaps(fresh.gears(),gearOther).flat())
  await g.tiles(...swaps(gearOther,gearAnswer).flat())
  await expect(title).toHaveText('Out of tins');await about('baking','runs out of tins','Look in the oven');await at('oven');await solved(3)
  await expect.poll(mended).toEqual({'landing window':1,smoke:9})
  expect(await inSight('The dough')).toBe(false)
  await says('Wilf','I was not thinking')

  await start('Oven','oven')
  // A loaf with nowhere to go stays where it is.
  await g.tiles(loaves.findIndex((_,i)=>!placesFor(fresh.oven(),i).length))
  expect(await pieces('oven')).toEqual(fresh.oven())
  await g.tiles(...S.oven)
  await expect(title).toHaveText('The man who snores');await about('letter','Yes, I am ill','Continue')
  await about('hook','There is a key in this envelope','Continue')
  // Rosa is only at the gate while she is talking.
  await expect(title).toHaveText('Rosa');await expect.poll(who).toEqual(['Rosa','Wilf'])
  await about('gate','coming on the Friday boat','Continue')
  await expect(title).toContainText('End of Chapter IV');await about('gate','I would have liked to be asked','Stay a while')
  await expect(heading).toHaveText('The mill');await expect.poll(who).toEqual(['Wilf'])
  await g.capture('The bread is out')

  // The finished chapter loads again as it was left, and every way out has something to tap.
  await page.reload();await g.idle()
  for(const id of ids)expect((await g.save()).done[id],id).toBe(true)
  await expect.poll(mended).toEqual({'landing window':1,smoke:9,bread:1,key:1})
  await says('Wilf','Take one for the walk')
  // The letter can be read again. The key is in the envelope until it has been, and then back on its hook.
  await g.press('Oven');await expect(g.note.locator('.why')).toContainText('across the way out')
  await g.press('Read it again');await story('Yes, I am ill');await expect.poll(async()=>(await mended()).key).toBeUndefined()
  for(const button of ['Continue','Continue','Continue','Stay a while'])await shut(button)
  await expect.poll(async()=>(await mended()).key).toBe(1)
  await g.press('Back')
  await walk('Post office');await says('Mica','I have the door')
  await expect.poll(mended).toEqual({'stamp drawer':1,'Mica at the door':1})
  await walk('The mill');await walk('Post office')
  // The front door leads out into the street, and the way back in is behind you.
  await g.press('Front garden');await expect(heading).toHaveText('Bellweather');await walk('Post office')
  // The half door goes down to the quay, where the next chapter begins.
  await walk('The harbour');expect((await g.save()).room).toBe(15);await expect(title).toContainText('Low Water')
})

test('nobody is up at the mill until the post comes',async({page,baseURL},info)=>{
  const {g,heading,who,mended}=chapter(page,info),stand=(...at)=>page.evaluate(at=>window.bellweather.stand(...at),at)
  const tap=async(...at)=>{
    if(eyes){await page.evaluate(at=>window.bellweather.toward(...at),at);await g.idle()}
    await g.at(...await page.evaluate(at=>window.bellweather.point(...at),at))
  }
  const early=before.slice(0,-1),save=done=>({...state(0),done:Object.fromEntries(done.map(k=>[k,true]))})
  await seed(page,save(early));await page.goto(baseURL);await g.idle()
  for(const [done,words,spot,dough,answer] of [
    // From Pip's own height the washing line is in front of the middle of it.
    [early,'smells of yeast round the back',[-28.1,-36.2,0,3],[.97,eyes?1.85:1.6,-3],'left to prove'],
    [[...before,'sorting'],'no stamps on them',[-27.6,-28.4,3.1,3],[0,2.5,-.3],'The dough is up']
  ]){
    await page.evaluate(s=>localStorage.setItem('bellweather-1',JSON.stringify(s)),save(done));await page.reload();await g.idle()
    await stand(-27,-22);await expect(heading).toHaveText('Bellweather')
    // Walking into the yard says why nothing is open. There is nothing to use, and only something to poke.
    await stand(-26.4,-28.9,3,3);await expect(g.status()).toContainText(words);await g.idle()
    await expect(page.locator('#use')).toBeHidden()
    expect(await who()).not.toContain('Wilf');expect((await g.where()).room).toBe(0)
    for(const name of ['The dough','Wilf','Mill gears','Oven'])expect(await page.evaluate(n=>window.bellweather.find(n),name),name).toBeNull()
    await tap('gears',-.4,-1,0);await expect(g.status()).toContainText('taken the mill to bits')
    // The dough is where the words say: at the back of the house first, and up at the front on Friday.
    await stand(...spot);await g.idle();await tap('dough',...dough);await expect(g.status()).toContainText(answer)
  }
  await expect.poll(mended).not.toHaveProperty('smoke')
})

test('letters, stamps and gears are carried to their places',async({page,baseURL},info)=>{
  const {g,title,start,pieces,visit,lit}=chapter(page,info)
  await seed(page,state(13));await page.goto(baseURL);await g.idle()
  await start('Pigeonholes','sorting')
  await g.drag('tile0','tile'+HOLE);expect(await pieces('sorting')).toEqual([0,-1,-1,-1])
  // A letter dropped on another takes its place, and a letter can move from hole to hole.
  await g.drag('tile1','tile'+HOLE);expect(await pieces('sorting')).toEqual([-1,0,-1,-1])
  await g.drag('tile'+HOLE,'tile'+(HOLE+8));expect(await pieces('sorting')).toEqual([-1,8,-1,-1])
  for(const i of [0,2,3])await g.drag('tile'+i,'tile'+(HOLE+homes[i]))
  await g.drag('tile'+(HOLE+8),'tile'+(HOLE+homes[1]))
  await expect(title).toHaveText('Thursdays only')

  await visit(13,1);await start('Stamp drawer','stamps')
  const middle=await page.evaluate(()=>{const p=window.bellweather.locate('tile5');return [p.x,p.y]})
  await g.drag('tile3','tile'+(LETTER+2));expect((await pieces('stamps'))[3]).toBe(2)
  await g.drag('tile3',middle);expect((await pieces('stamps'))[3]).toBe(-1)
  // Pick a letter first and it takes the stamps that are tapped, or gives them back.
  await g.tiles(LETTER+3,2,3,2);expect((await pieces('stamps')).slice(0,5)).toEqual([-1,-1,-1,3,-1])
  await g.tiles(LETTER+3,3);expect((await pieces('stamps'))[3]).toBe(-1)

  // The number on a beam lights up when the gears at its two ends fit.
  const fitting=a=>beams.filter((_,i)=>touching(a,i)).length
  await visit(14,2);await start('Mill gears','gears');await expect.poll(()=>lit('fits')).toBe(fitting(fresh.gears()))
  await g.drag('tile0','tile5')
  const order=await pieces('gears');expect(order).toEqual([5,2,4,0,3,1]);await expect.poll(()=>lit('fits')).toBe(fitting(order))
  // The numbers on the beams answer too, but a gear cannot go there.
  await g.drag('tile5','tile7');await g.tiles(8);expect(await pieces('gears')).toEqual(order)
  for(const [a,b] of swaps(order,gearAnswer))await g.drag('tile'+a,'tile'+b)
  await expect(title).toHaveText('Out of tins')
})

test('loaves are pushed along the tray until something is in the way',async({page,baseURL},info)=>{
  const {g,title,start,pieces}=chapter(page,info)
  await seed(page,state(14,3));await page.goto(baseURL);await g.idle();await start('Oven','oven')
  const spot=k=>page.evaluate(k=>{const p=window.bellweather.locate('tile'+k);return [p.x,p.y]},k),a=fresh.oven()
  // How far one square is on the screen, across and down, from two pairs of empty squares.
  const full=loaves.flatMap((_,i)=>cellsOf(a,i)),empty=[...Array(SIDE*SIDE).keys()].filter(s=>!full.includes(s))
  const [across,down]=await Promise.all([1,SIDE].map(async(n,k)=>{const s=empty.find(s=>empty.includes(s+n)&&(n>1||s%SIDE<SIDE-1));return (await spot(SQUARE+s+n))[k]-(await spot(SQUARE+s))[k]}))
  const push=async(i,n)=>{const [x,y]=await spot(i);await g.drag([x,y],loaves[i][3]?[x+across*n,y]:[x,y+down*n])}
  const answer=g.note.locator('.help li').last()
  await g.press('Hint');await g.press('Hint');await g.press('Show the answer')
  await expect(answer).toContainText('Slide the seeded loaf left')
  // Half a square is not a move.
  await push(ovenMoves[0][0],.3*Math.sign(ovenMoves[0][1]-a[ovenMoves[0][0]]));expect(await pieces('oven')).toEqual(a)
  for(const [n,[i,to]] of ovenMoves.entries()){
    const by=to-a[i],end=stops(a,i).every(([d])=>d*Math.sign(by)<=Math.abs(by))
    // Shoved as far as the screen allows, a loaf stops at whatever is in its way.
    await push(i,end?Math.sign(by)*(Math.abs(by)+1.6):by);a[i]=to
    if(n<ovenMoves.length-1)expect(await pieces('oven'),'slide '+(n+1)).toEqual(a)
    // The answer is only three slides long. After that the lamp goes on from wherever the loaves are.
    if(n===2){await g.press('Hint');await expect(answer).toContainText('Slide the');await expect(answer).not.toContainText('seeded loaf left')}
  }
  await expect(title).toHaveText('The man who snores')
})

test('a loaf let go on another and a drag over the bare tray do no harm',async({page,baseURL},info)=>{
  const {g,start,pieces}=chapter(page,info),spot=k=>page.evaluate(k=>{const p=window.bellweather.locate('tile'+k);return [p.x,p.y]},k)
  await seed(page,state(14,3));await page.goto(baseURL);await g.idle();await start('Oven','oven')
  // All of them stay on the tray, and no two share a square.
  const taken=async()=>{const a=await pieces('oven')||fresh.oven();return loaves.flatMap((_,k)=>cellsOf(a,k))},whole=async why=>{const cells=await taken();expect(new Set(cells).size,why).toBe(cells.length)}
  for(const i of loaves.keys())for(const j of loaves.keys())if(i!==j){await g.drag(await spot(i),await spot(j));await whole(i+' let go on '+j)}
  // On an empty square there is nothing to take hold of.
  for(const s of [...Array(SIDE*SIDE).keys()])if(!(await taken()).includes(s)){await g.drag(await spot(SQUARE+s),await spot(0));await whole('a drag from square '+s)}
})

test('every part of the four puzzles is big enough for a finger on a small phone',async({page,baseURL},info)=>{
  test.skip(info.project.name!=='phone','sized explicitly')
  await page.setViewportSize({width:360,height:640})
  const {g,start,visit}=chapter(page,info)
  await seed(page,state(13));await page.goto(baseURL);await g.idle()
  for(const [solved,room,name,count] of [[0,13,'Pigeonholes',HOLE+9],[1,13,'Stamp drawer',LETTER+4],[2,14,'Mill gears',6],[3,14,'Oven',SQUARE]]){
    // At the mill you walk up to it first. From the lane its middle lies right beside the card with the next step.
    await visit(room,solved);if(room===14){await page.evaluate(n=>window.bellweather.face(n),name);await g.idle()}
    await start(name,ids[solved])
    // How far each part reaches across and down, on a grid of points.
    const reach=await page.evaluate(()=>{
      const out={},step=5
      for(let y=0;y<innerHeight;y+=step)for(let x=0;x<innerWidth;x+=step){
        if(document.elementFromPoint(x,y)?.id!=='world')continue
        const b=out[window.bellweather.means(x,y)]??=[x,y,x,y]
        b[0]=Math.min(b[0],x);b[2]=Math.max(b[2],x);b[3]=y
      }
      return Object.fromEntries(Object.entries(out).map(([k,[l,t,r,b]])=>[k,Math.min(r-l,b-t)+step]))
    })
    for(let i=0;i<count;i++)expect(reach['tile'+i],ids[solved]+' part '+i).toBeGreaterThanOrEqual(40)
  }
})
