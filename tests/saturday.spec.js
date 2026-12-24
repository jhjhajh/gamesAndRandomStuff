import {test,expect,driver,seed,chapterOne,patience,eyes} from './helpers.js'
import {J} from '../games/bellweather/chapters.js'
import {solutions as S,stakes,rocks,brassStart} from '../games/bellweather/saturday-rules.js'

const HARBOUR=15,DOME=16
const order=[...chapterOne,'register','dial',...J.ids]
const before=id=>Object.fromEntries(order.slice(0,order.indexOf(id)).map(k=>[k,true]))
const seen=Object.fromEntries(Array.from({length:19},(_,i)=>[i,true]))
const save=(room,goal,more={})=>({room,done:before(goal),dusk:true,seen,...more})
const pieces=async(g,id)=>(await g.save()).pieces[id]
// Start again from another stage in a test that has already loaded the game.
const jump=async(page,g,state)=>{
  await page.evaluate(s=>localStorage.setItem('bellweather-1',s),JSON.stringify({pieces:{},items:[],notes:{},physical:true,v8:true,linked:true,fitted:{},started:true,turned:true,...state}))
  await page.reload();await g.idle()
}

test('Chapter V, from low water to the Friday boat',async({page,baseURL},info)=>{
  const g=driver(page,info),title=page.locator('dialog h2')
  const start=async(name,view)=>{await g.open(name);expect((await g.where()).view).toBe(view)}
  const solved=async(n,text)=>{await expect(page.locator('#note .prize')).toContainText(text);await expect(page.locator('#tracker')).toHaveAttribute('aria-label',new RegExp(n+' of 4'));await g.out()}
  const says=async(who,text)=>expect(await g.hear(()=>g.press(who)),who+' says').toContain(text)
  // Closing a story page moves the camera a frame later, so wait for that before tapping anything.
  const turn=async name=>{await g.press(name);await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));await g.idle()}
  // What each repair leaves in the room, and the line that says why the answer was the answer.
  const mended=()=>page.evaluate(()=>window.bellweather.mended())
  const why=async(name,text)=>{await g.press(name);await expect(g.note.locator('.why')).toContainText(text);await g.press('Back')}

  await seed(page,save(HARBOUR,'buoys',{seen:{13:true}}))
  await page.goto(baseURL);await g.idle()
  await expect(title).toContainText('Low Water')
  await expect(page.locator('dialog')).toContainText('three of his own anchors');await turn('Continue')
  await turn('Go down to the sand')
  await g.capture('Harbour');await expect.poll(mended).toEqual({})
  // The way up the Hill is there to walk, and the door at the end of it is shut.
  await g.press('The light, locked')
  await expect(g.status()).toContainText('until the boat is afloat')
  expect((await g.where()).room,'nobody gets in').toBe(HARBOUR)
  // Everybody has a second thing to say.
  await says('Nils','I’d only lost the sea');await says('Nils','named after me')
  await says('Tally','The chalk counts the crossings')
  // The fog is drawn in a way of its own, and it still has to answer. It lies off the end of the quay.
  await page.evaluate(()=>window.bellweather.stand(24.9,-51.3,1.2,1.3));await g.idle()
  // The banks breathe, so this is a point with the same soft thing well to both sides of it. The flag on the mast is not that wide.
  const soft=await page.evaluate(()=>{
    const b=window.bellweather,what=(x,y)=>document.elementFromPoint(x,y)?.id==='world'&&!b.means(x,y)&&b.pokes(x,y)
    for(let y=60;y<innerHeight-60;y+=9)for(let x=9;x<innerWidth;x+=9){const fog=what(x,y);if(fog&&fog.startsWith('cloth')&&[[40,0],[-40,0],[0,12],[0,-12]].every(([i,j])=>what(x+i,y+j)===fog))return [x,y]}
  })
  expect(soft,'fog to poke').toBeTruthy();await g.at(...soft);await expect(g.status()).toContainText('coal smoke');await g.idle()

  // A floating boat brings the tide up over the stakes, so the rocks come before the ropes.
  await g.read('Moorings','find the rocks before I do');expect((await g.where()).view).toBe('')

  await g.read('Sounding notes','There are seven rocks')
  await start('Channel','buoys')
  await expect(g.note).toContainText('corners included')
  // A stake shows which squares it counts and never takes a buoy itself.
  const stake=Number(Object.keys(stakes)[0]),clear=[0,2,5].find(i=>!rocks.includes(i))
  await g.tiles(stake);expect((await pieces(g,'buoys'))[stake]).toBe(0)
  // One tap for a buoy, two for clear water, three to put it back.
  for(const mark of [1,2,0]){await g.tiles(clear);expect((await pieces(g,'buoys'))[clear]).toBe(mark)}
  // Seven buoys with one in the wrong place are not an answer.
  await g.tiles(clear,...S.buoys.slice(1))
  expect((await g.save()).done.buoys).toBeUndefined()
  await g.press('Reset');expect((await pieces(g,'buoys')).every(v=>v===0)).toBe(true)
  await g.tiles(...S.buoys);await solved(1,'The rocks are marked')
  await expect.poll(mended).toEqual({'buoy lamp':7});await why('Channel','no stake touches')

  await says('Nils','very thorough')
  await start('Moorings','ropes')
  await g.tiles(0,3);expect(await pieces(g,'ropes')).not.toEqual(J.fresh.ropes())
  expect((await g.save()).done.ropes).toBeUndefined()
  await g.press('Reset');expect(await pieces(g,'ropes')).toEqual(J.fresh.ropes())
  await g.tiles(...S.ropes)
  await expect(title).toHaveText('The one with the boat');await turn('Continue')
  // The next puzzle is up the Hill, and nobody has to go there yet.
  await expect(page.locator('dialog')).toContainText('He must have done them in the dark');await expect(g.button('Go up to the light')).toBeVisible();await turn('Stay a while')
  await expect(page.locator('h1')).toHaveText('The harbour')
  await expect.poll(mended).toEqual({'buoy lamp':7,'cabin light':1,'mooring rope':1});await why('Moorings','only one order')
  // He has tied her to the bollard himself, and he is not proud of it. It can be seen from further along the quay.
  await page.evaluate(()=>window.bellweather.stand(22.9,-51.6,-1,1.3));await g.idle()
  await g.at(...await page.evaluate(()=>window.bellweather.point('buoys',-1.7,1.22,-2.87)));await expect(g.status()).toContainText('mostly knot');await g.idle()
  await g.read('Buffer stop','Due for inspection, Friday')
  await says('Nils','She floats')
  await g.capture('Afloat')

  await g.press('The light')
  await expect(title).toContainText('The light');await turn('Sit down')
  await expect(page.locator('h1')).toHaveText('The light')
  await g.capture('Dome');await expect.poll(mended).toEqual({})
  await says('Edda','the old chart is no use')
  // Edda has not found north yet, so the lamp can wait.
  await g.read('Harbour lamp','North first')

  await g.read('Almanac','The brightest star rises first')
  await start('Star chart','stars')
  await expect(g.note).toContainText('twenty ways')
  // Only the brightest star will do to begin with, and a line needs a line on the chart to follow.
  const refused=async(path,star,why)=>{await g.tiles(...path,star);expect(await pieces(g,'stars')).toEqual(path);await expect(g.status()).toContainText(why);await g.press('Reset')}
  await refused([],0,'brightest one rises first')
  await refused([6,7],0,'No line joins those two')
  await refused([6,7,8,9,7],8,'Once is enough')
  await refused([6,5],4,'points the other way')
  await g.tiles(6,7);expect(await pieces(g,'stars')).toEqual([6,7])
  await g.tiles(7);expect(await pieces(g,'stars')).toEqual([6])
  await g.press('Reset')
  await g.tiles(...S.stars);await solved(3,'North is found')
  await expect.poll(mended).toEqual({'star chart':1,'open roof':1});await why('Star chart','end at the other')

  await says('Edda','a storm, three hundred and sixty-five times')
  await g.read('Diary','seventy-six years')
  await g.read('Harbour lights','A wren, tail up')
  await start('Harbour lamp','shadow')
  await expect(g.note.locator('svg')).toBeAttached()
  await g.tiles(1);expect((await pieces(g,'shadow'))[1]).toBe(brassStart[1]+1)
  // The shadow on the wall answers for the brass that throws it.
  await g.tiles(4);expect((await pieces(g,'shadow'))[1]).toBe((brassStart[1]+2)%8)
  expect((await g.save()).done.shadow).toBeUndefined()
  await g.press('Reset')
  // The legs carry the head and the tail round, and the head carries the tail.
  await g.tiles(2);expect(await pieces(g,'shadow')).toEqual(brassStart.map(v=>(v+1)%8))
  await g.tiles(0);expect(await pieces(g,'shadow')).toEqual([5,0,6])
  await g.press('Reset')
  await g.tiles(...S.shadow)
  await expect(title).toHaveText('The one who counts things');await turn('Continue')
  // Turning the light walks down to the harbour, and the boat comes in there.
  await expect(page.locator('dialog')).toContainText('He took Friday');await turn('Turn the light')
  await expect(page.locator('h1')).toHaveText('The harbour')
  await expect(title).toHaveText('The Friday boat');await expect(page.locator('dialog')).toContainText('up the plank');await turn('Continue')
  await expect(page.locator('dialog')).toContainText('You’re exactly the same');await turn('Continue')
  await expect(page.locator('dialog')).toContainText('Otto');await turn('Continue')
  await expect(title).toContainText('End of Chapter V');await expect(page.locator('dialog')).toContainText('unopened')
  await expect(g.button('Climb the tower')).toBeVisible();await turn('Stay a while')
  await expect(page.locator('h1')).toHaveText('The harbour')
  await g.capture('The Friday boat');await expect.poll(mended).toEqual({'buoy lamp':7,'cabin light':1,'mooring rope':1,'Friday boat':1,passengers:1})
  for(const [who,...lines] of [['Rosa','The letter can wait','enough socks'],['Ines','button my coat','asking for my ticket'],['Otto','your crab','a cold'],['Nils','look at the knots','what the rocks are for']])for(const text of lines)await says(who,text)

  // It is all still there after a reload. The ones with a key have gone up the tower, and the way back to town is open.
  await page.reload();await g.idle()
  expect((await g.save()).done).toMatchObject({buoys:true,ropes:true,stars:true,shadow:true})
  await says('Ines','gone up the tower');await says('Otto','the fog go')
  await g.press('The light');await expect(page.locator('h1')).toHaveText('The light')
  await expect.poll(mended).toEqual({'star chart':1,'open roof':1,'harbour light':1});await why('Harbour lamp','so they come first')
  // The door of the light opens onto the Hill. From there it is a walk down to the boats, or back to town.
  await g.press('Town');await expect(page.locator('h1')).toHaveText('Bellweather')
  await says('Otto','Can the crab come too');await expect(page.locator('h1')).toHaveText('The harbour')
  await g.press('Post office');await expect(page.locator('h1')).toHaveText('Post office')
})

// Whoever is needed somewhere else has gone there by the next time this room is entered.
test('nobody is in two places',async({page,baseURL},info)=>{
  const g=driver(page,info),title=page.locator('dialog h2')
  // Out of doors Pip goes up to each of them, and whoever is not here cannot be spoken to here. Indoors the room turns.
  const about=async()=>{
    const all=[],{room,wild}=await g.where(),names=['Nils','Rosa','Ines','Otto','Edda'],seen=n=>page.evaluate(n=>!!window.bellweather.find(n),n)
    // Through Pip's own eyes it takes more steps to look all the way round.
    if(!wild)for(let i=0;i<(eyes?16:4);i++){await g.press('Rotate right');for(const n of names)if(!all.includes(n)&&await seen(n))all.push(n)}
    else for(const n of names)for(const turn of [.6,-.6,1.3,-1.3]){
      if(!await page.evaluate(([n,a])=>window.bellweather.face(n,a),[n,turn]))break
      await g.idle();if((await g.where()).room===room&&await seen(n)){all.push(n);break}
    }
    return all.sort()
  }
  await page.goto(baseURL)
  for(const [room,goal,who] of [[HARBOUR,'buoys',['Nils']],[HARBOUR,'shadow',['Nils']],[HARBOUR,'drum',['Ines','Otto']],[HARBOUR,'lanterns',[]],[DOME,'shadow',['Edda']],[DOME,'drum',[]]]){
    await jump(page,g,save(room,goal));expect(await about(),room+' before '+goal).toEqual(who)
  }
  // Whoever is read about again is there for it: first up here, then down on the quay, where the story goes on.
  const who=()=>page.evaluate(()=>window.bellweather.who())
  await jump(page,g,{...save(DOME,'drum'),done:Object.fromEntries(order.map(k=>[k,true]))})
  await g.press('Harbour lamp');await g.press('Read it again')
  await expect(title).toHaveText('The one who counts things');await g.capture('Read again');await expect.poll(who).toEqual(['Edda'])
  await g.press('Continue');await g.press('Turn the light')
  await expect(title).toHaveText('The Friday boat');await expect.poll(who).toEqual(['Ines','Nils','Otto','Rosa'])
  for(const b of ['Continue','Continue','Continue','Stay a while'])await g.press(b)
  await expect(page.locator('dialog')).toBeHidden();expect(await about()).toEqual(['Ines','Nils','Otto','Rosa'])
})

test('a reload on the quay starts the story again up in the light',async({page,baseURL},info)=>{
  test.skip(info.project.name!=='laptop','what is saved does not depend on the screen')
  const g=driver(page,info),title=page.locator('dialog h2'),heading=page.locator('h1')
  await seed(page,save(DOME,'shadow'));await page.goto(baseURL);await g.idle()
  await g.open('Harbour lamp');await g.tiles(...S.shadow)
  await g.press('Continue');await g.press('Turn the light')
  await expect(title).toHaveText('The Friday boat');await expect(heading).toHaveText('The harbour')
  await page.reload();await g.idle()
  await expect(title).toHaveText('The one who counts things');await expect(heading).toHaveText('The light')
})

// Where a part's own middle is on the screen, and a point on it that can be tapped.
const middle=(page,k)=>page.evaluate(k=>window.bellweather.point(k),k)
const spot=(page,k)=>page.evaluate(k=>{const p=window.bellweather.locate(k);return [p.x,p.y]},k)

test('the sea does not come in over Pip',async({page,baseURL},info)=>{
  const g=driver(page,info),height=()=>page.evaluate(()=>window.bellweather.pip.at.y)
  await seed(page,save(HARBOUR,'ropes'));await page.goto(baseURL);await g.idle()
  // Down on the sand beside the boat, where the water will be.
  await page.evaluate(()=>window.bellweather.stand(18.5,-47.5,0,-.3));await g.idle();expect(await height()).toBeLessThan(0)
  await g.press('Moorings');await g.tiles(...S.ropes);await g.press('Continue');await g.press('Stay a while');await g.idle()
  expect(await height()).toBeGreaterThan(.5)
})

test('the buoys and the ropes can be moved by hand',async({page,baseURL},info)=>{
  const g=driver(page,info)
  await seed(page,save(HARBOUR,'buoys'))
  await page.goto(baseURL);await g.idle();await g.open('Channel')
  const on=async()=>(await pieces(g,'buoys')).flatMap((v,i)=>v?[i]:[])
  // Buoys go from the plank to a square, from there to another, and back to the plank.
  await g.drag('tile25','tile0');await expect.poll(()=>on()).toEqual([0])
  await g.drag('tile0','tile5');await expect.poll(()=>on()).toEqual([5])
  // A stake or another buoy is in the way, and so is thin air.
  await g.drag('tile26','tile6');await g.drag('tile5','tile'+Object.keys(stakes)[0]);await g.drag('tile5','tile6')
  await expect.poll(()=>on()).toEqual([5,6])
  const [x]=await spot(page,'tile5');await g.drag('tile5',[x,66]);await g.tiles(5)
  expect((await pieces(g,'buoys'))[5],'a tap after a drag that came to nothing').toBe(2)
  await g.tiles(5);await g.drag('tile6','tile27');await expect.poll(()=>on()).toEqual([])
  // Six by tapping, and the last one left on the plank by hand.
  await g.tiles(...rocks.slice(1));await g.drag('tile31','tile'+rocks[0])
  await expect(page.locator('#note .prize')).toContainText('The rocks are marked')

  // Each knot takes its ropes along to the ring it is dropped on.
  await g.out();await g.open('Moorings')
  for(let k=0;k<S.ropes.length;k+=2)await g.drag('tile'+S.ropes[k],'tile'+S.ropes[k+1])
  await expect(page.locator('dialog h2')).toHaveText('The one with the boat')
})

test('the Finch can be drawn and the brass turned by hand',async({page,baseURL},info)=>{
  const g=driver(page,info)
  await seed(page,save(DOME,'stars'))
  await page.goto(baseURL);await g.idle();await g.open('Star chart')
  // Going back along the line takes it back. Then the whole bird in one run of the finger.
  await g.drag(...[6,7,8,7].map(i=>'tile'+i));expect(await pieces(g,'stars')).toEqual([6,7])
  await g.press('Reset')
  await g.drag(...S.stars.map(i=>'tile'+i))
  await expect(page.locator('#note .prize')).toContainText('North is found')

  // Brass turns about its pin, by the plate itself or by its shadow, either way round.
  await g.out();await g.open('Harbour lamp')
  const swing=async(part,eighths)=>{
    const [cx,cy]=await middle(page,'part/shadow/tile'+part),[x,y]=await spot(page,'tile'+part),r=Math.max(46,Math.hypot(x-cx,y-cy)),a=Math.atan2(y-cy,x-cx),n=Math.abs(eighths)*2
    await g.drag([x,y],...Array.from({length:n+1},(_,k)=>{const t=a+k/n*eighths*Math.PI/4;return [cx+r*Math.cos(t),cy+r*Math.sin(t)]}))
  }
  await swing(1,2);expect(await pieces(g,'shadow')).toEqual([3,0,5])
  await swing(4,-2);expect(await pieces(g,'shadow')).toEqual(brassStart)
  // Once right round goes through the answer for that piece and out again.
  await swing(4,8);expect(await pieces(g,'shadow')).toEqual(brassStart)
  // The legs take the other two with them, and the head takes the tail.
  await swing(5,3);expect(await pieces(g,'shadow')).toEqual([6,1,0])
  await swing(3,2);expect(await pieces(g,'shadow')).toEqual([0,3,0])
  await swing(4,-3)
  await expect(page.locator('dialog h2')).toHaveText('The one who counts things')
})

test('Low Water with the keyboard only',async({page,baseURL},info)=>{
  test.skip(info.project.name!=='laptop','keyboard play is for desktop')
  const g=driver(page,info),key=async k=>{await page.keyboard.press(k);await g.idle()}
  // Steer the ring by comparing where it is with where it should be. Back in the same place, try the other way.
  const goTo=async target=>{
    const been={}
    for(let n=0;n<16;n++){
      const {cursor}=await g.where();if(cursor===target)return
      if(!cursor){await key('ArrowRight');continue}
      const [a,b]=await page.evaluate(both=>both.map(k=>window.bellweather.locate(k)),[cursor,target]),dx=b.x-a.x,dy=b.y-a.y
      been[cursor]=!been[cursor]
      await key((Math.abs(dx)>Math.abs(dy))===been[cursor]?dx>0?'ArrowRight':'ArrowLeft':dy>0?'ArrowDown':'ArrowUp')
    }
    throw new Error('the ring never reached '+target)
  }
  await page.goto(baseURL)
  for(const [id,room,name] of [['buoys',HARBOUR,'Channel'],['ropes',HARBOUR,'Moorings'],['stars',DOME,'Star chart'],['shadow',DOME,'Harbour lamp']]){
    await jump(page,g,save(room,id))
    await g.button(name).focus();await key('Enter');expect((await g.where()).view).toBe(id)
    for(const i of S[id]){await goTo('tile'+i);await key('Enter')}
    await expect.poll(async()=>(await g.save()).done[id],{message:id+' is solved'}).toBe(true);await g.out()
  }
})

test('every part of Low Water can be tapped on the smallest phone',async({page,baseURL},info)=>{
  test.skip(info.project.name!=='phone','a phone is the hard case')
  const g=driver(page,info)
  await page.setViewportSize({width:360,height:640})
  await page.goto(baseURL)
  const parts={buoys:[HARBOUR,'Channel',32],ropes:[HARBOUR,'Moorings',7],stars:[DOME,'Star chart',11],shadow:[DOME,'Harbour lamp',6]}
  for(const [id,[room,name,n]] of Object.entries(parts)){
    // With the clue read, its paper takes up as much of the screen as it ever will.
    await jump(page,g,save(room,id,{notes:Object.fromEntries(J.links[id].map(c=>[c,J.clues[c]]))}))
    await g.open(name)
    for(let i=0;i<n;i++)expect(await page.evaluate(k=>window.bellweather.locate(k),'tile'+i),id+' part '+i).not.toBeNull()
    await g.capture(name)
  }
})

test('full motion: the boat rights itself and the Friday boat comes in',async({page,baseURL},info)=>{
  const g=driver(page,info),title=page.locator('dialog h2'),body=page.locator('body')
  await page.emulateMedia({reducedMotion:'no-preference'})
  const last=async(name,taps)=>{
    await g.open(name);await g.tiles(...taps.slice(0,-1))
    const p=await page.evaluate(k=>window.bellweather.locate(k),'tile'+taps.at(-1));await g.at(p.x,p.y)
  }
  await seed(page,save(HARBOUR,'ropes'))
  await page.goto(baseURL);await g.idle()
  await last('Moorings',S.ropes)
  await expect(body).toHaveClass(/cinema/)
  await expect(title).toHaveText('The one with the boat',{timeout:30000*patience})
  await expect(body).not.toHaveClass(/cinema/)

  await jump(page,g,save(DOME,'shadow'))
  await last('Harbour lamp',S.shadow)
  // The letter is read before the light goes round.
  await expect(title).toHaveText('The one who counts things',{timeout:30000*patience});await g.click(g.button('Continue'))
  await expect(page.locator('dialog')).toContainText('He took Friday')
  // Then it is played out down at the harbour, with nothing in front of it. The page itself takes note, because a slow computer may look too late.
  await page.evaluate(()=>new MutationObserver(()=>{if(document.body.classList.contains('cinema')&&!document.querySelector('dialog[open]'))window.__played=true}).observe(document.body,{attributes:true,subtree:true}))
  await g.click(g.button('Turn the light'));await expect.poll(()=>page.evaluate(()=>window.__played)).toBe(true);await expect(page.locator('h1')).toHaveText('The harbour')
  // A tap ends the scene early.
  await expect(async()=>{if(await body.evaluate(b=>b.classList.contains('cinema')))await g.at(200,300);await expect(title).toHaveText('The Friday boat',{timeout:900})}).toPass({timeout:20000*patience})
  await expect(body).not.toHaveClass(/cinema/)
  await expect(page.locator('dialog')).toContainText('one suitcase')
})
