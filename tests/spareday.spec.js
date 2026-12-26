import {test,expect,driver,seed,chapterOne,patience,eyes} from './helpers.js'
import {J} from '../games/bellweather/chapters.js'
import {solutions as S,drumStart,drumAnswer,LEVER,keyOrder,keySides,TURN_RIGHT,posts,spans,spanOf,lanternAnswer,lanternStart,calendarStart,calendarAnswer,windows,HANDLE} from '../games/bellweather/spareday-rules.js'

// Chapter VI, The Spare Day: the clockworks (room 17) and the square below it (room 18).
const TOWER=8,WORKS=17,SQUARE=18,pages=5+Object.keys(J.stories).length
const order=[...chapterOne,'register','dial',...J.ids]
const before=id=>Object.fromEntries(order.slice(0,order.indexOf(id)).map(k=>[k,true]))
const been=Object.fromEntries(Array.from({length:19},(_,i)=>[i,true]))
const save=(room,goal,more={})=>({room,done:before(goal),dusk:true,seen:been,...more})

// A driver that also knows the chapter: what is on each puzzle now, and whether it is done.
async function play(page,baseURL,info,state){
  const g=driver(page,info)
  await seed(page,state);await page.goto(baseURL);await g.idle()
  return {...g,title:page.locator('dialog h2').first(),panel:page.locator('dialog'),
    now:async id=>(await g.save()).pieces[id],done:async id=>!!(await g.save()).done[id],
    start:async(name,view)=>{await g.open(name);expect((await g.where()).view).toBe(view)},
    solved:async(n,text)=>{await expect(page.locator('#note .prize')).toContainText(text);await expect(page.locator('#tracker')).toHaveAttribute('aria-label',new RegExp(n+' of 4'));await g.out()},
    // The last tap of a try, and what is said about it before the words fade.
    hears:async(tile,text)=>{await g.at(...await middle(page,'tile'+tile));await expect(g.status()).toContainText(text);await g.idle()},
    walk:async room=>{await g.press(room);await expect(page.locator('h1')).toHaveText(room)},
    // What the repairs so far have changed for good, as far as it can be seen from here.
    marks:()=>page.evaluate(()=>window.bellweather.mended()),
    // A story page never lies on top of the thing it is about.
    beside:async(name,...at)=>{
      const [x,y]=await point(page,name,...at),card=await page.locator('dialog').boundingBox(),{width,height}=page.viewportSize()
      expect(x>0&&x<width&&y>0&&y<height&&!(x>card.x&&x<card.x+card.width&&y>card.y&&y<card.y+card.height),name+' is in sight at '+[x,y].map(Math.round)).toBe(true)
    }}
}
// The middle of a part, and a point on it that is drawn round its own centre.
const middle=(page,key)=>page.evaluate(k=>{const p=window.bellweather.locate(k);return p&&[p.x,p.y]},key)
const point=(page,name,...at)=>page.evaluate(([n,a])=>window.bellweather.point(n,...a),[name,at])
// Pip somewhere in the square, counted from its middle. `yaw` is which way Pip looks and `pitch` how far down the camera does.
const stand=async(g,page,x,z,pitch,yaw=Math.PI)=>{await page.evaluate(([x,z,pitch,yaw])=>{const {stand,pip}=window.bellweather;stand(x,z+2,yaw,1.7);pip.pitch=pitch},[x,z,pitch,yaw]);await g.idle()}
// The town clock hangs high on the tower, above the calendar: this is the middle of its dial, as seen from the calendar.
const CLOCK=[-.54,6.7,.1]
// From the open side of the square, with the head up, it is in full view. A poke says what it makes of the time.
const askClock=async(g,page,text)=>{await stand(g,page,0,6.5,-.05);await g.at(...await point(page,'calendar',...CLOCK));await expect(g.status()).toContainText(text);await g.idle()}
// Space uses what the button at Pip's feet offers, and the button still has its name afterwards.
const byKey=async(g,page,name)=>{await page.keyboard.press(' ');await g.idle();await expect(page.locator('#use')).toHaveAttribute('title',name)}
// Whether somebody can be seen from any of the four sides of the room.
const about=async(g,page,name)=>{let seen=false;for(let turn=0;turn<4;turn++){seen||=await page.evaluate(n=>!!window.bellweather.find(n),name);await g.press('Rotate right')}return seen}
// How yellow a small patch of the picture is: well above nought for a lit lamp, about nought for a grey one.
// The page may not load any picture, so this one is handed over as bytes.
const yellow=async(page,[x,y])=>page.evaluate(async text=>{
  const i=await createImageBitmap(new Blob([Uint8Array.from(atob(text),k=>k.charCodeAt(0))],{type:'image/png'})),c=document.createElement('canvas');c.width=i.width;c.height=i.height;const p=c.getContext('2d');p.drawImage(i,0,0)
  const d=p.getImageData(0,0,i.width,i.height).data;let sum=0;for(let k=0;k<d.length;k+=4)sum+=d[k]-d[k+2];return sum*4/d.length
},(await page.screenshot({clip:{x:x-3,y:y-3,width:6,height:6}})).toString('base64'))
// Walk the cabinet round from the keyhole that faces the player to each one in turn, turning its key.
const turnKeys=list=>list.flatMap((who,n)=>[...Array((keySides.indexOf(who)-(n?keySides.indexOf(list[n-1]):0)+4)%4).fill(TURN_RIGHT),who])

test('the square is there long before its chapter, and it is asleep',async({page,baseURL},info)=>{
  const g=await play(page,baseURL,info,{room:0,done:{mail:true},seen:{0:true}}),said=page.locator('#message')
  await stand(g,page,0,6.5,-.05)
  await expect(page.locator('h1')).toHaveText('The square');await expect(said).toContainText('There is a cat asleep on the table')
  // No supper, no lanterns and nobody about. What is there answers a poke, and has nothing to find out.
  const names=['Lanterns','Town calendar','Notice board','Long table','Wilf','Rosa','Edda','Nils','Ines','Otto']
  expect(await page.evaluate(list=>list.filter(n=>window.bellweather.find(n)),names)).toEqual([]);expect(await g.marks()).toEqual({})
  await askClock(g,page,'It has stopped');await g.capture('The square, asleep')
  await g.press('The clockworks, locked');await expect(said).toContainText('bolted on the other side');await expect(page.locator('h1')).toHaveText('The square')
  // The doors can be knocked at, and the benches are for sitting on.
  await stand(g,page,1.48,-3.4,.3);await byKey(g,page,'Knock');await expect(said).toContainText('A curtain moves')
  await stand(g,page,-3.4,-1.9,.3,-Math.PI/2);await byKey(g,page,'Bench');expect(await page.evaluate(()=>!!window.bellweather.pip.seat),'Pip sits').toBe(true)
})

test('Chapter VI, from the keeper’s hatch to the open cabinet',async({page,baseURL},info)=>{
  const g=await play(page,baseURL,info,save(TOWER,'drum',{seen:{},started:true})),{title,panel}=g

  // Up through the hatch in the tower. The way down to the square is there to see, and shut.
  await g.walk('The clockworks')
  await expect(title).toContainText('The Spare Day');await expect(panel).toContainText('it is not Sunday');await g.press('Ask what it says')
  await expect(title).toHaveText('The woman who is usually right');await expect(panel).toContainText('One of you will say no');await g.press('Read on')
  await expect(title).toHaveText('About Ines');await expect(panel).toContainText('I was going to say no');await g.press('Look for the day')
  await g.capture('The clockworks');await expect.poll(g.marks).toEqual({})
  await g.press('The square, locked');await expect(g.status()).toContainText('They have all climbed the tower')
  await expect(page.locator('h1')).toHaveText('The clockworks')
  await g.press('Wilf');await expect(g.status()).toContainText('empty stomach')
  await g.read('Plate','First note at the left')
  await g.read('Brass ear','still wet from the storm')

  // The drum. The clue book has the tune the way the box plays it, which is the wrong way round.
  await g.start('Chime drum','drum')
  await expect(g.note.locator('.marks10')).toHaveText(drumAnswer.slice().reverse().map(n=>n+1).join(''))
  await expect(g.note).toContainText('First note at the left')
  await g.tiles(...drumAnswer.slice().reverse().map((row,c)=>c*5+row));await g.hears(LEVER,'It plays 4, 4, 1, 3, 2, 2.')
  expect(await g.done('drum'),'the tune as the box plays it').toBe(false)
  await g.tiles(LEVER+3);expect(await g.now('drum'),'a bell rings and moves nothing').toEqual(drumAnswer.slice().reverse())
  await g.tiles(...S.drum);await expect(page.locator('dialog')).toContainText('All four of them')
  // It comes down while the page is open, and the camera waits for it where it ends.
  await expect.poll(()=>page.evaluate(()=>{const [x,y]=window.bellweather.point('part/keys/tile0'),{left,top}=document.querySelector('dialog').getBoundingClientRect(),wide=innerWidth>innerHeight;return x>0&&x<(wide?left:innerWidth)&&y>0&&y<(wide?innerHeight:top)}),'the cabinet beside the page, once it is down').toBe(true)
  await g.about('lowering','All four of them are going through their pockets','Look at the cabinet')
  expect((await g.where()).view,'straight to the cabinet').toBe('keys');await expect(page.locator('#tracker')).toHaveAttribute('aria-label',/1 of 4/);await g.press('Back')
  await expect.poll(async()=>(await g.marks()).chain,'the cabinet hangs lower').toBeGreaterThan(5)

  // The cabinet has come down. Four friends each say one thing, out loud and in the clue book.
  await g.press('Rosa');await expect(g.status()).toContainText('I’ll go last')
  expect((await g.where()).focus,'the camera stays where it is').toBe('')
  await g.start('Cabinet','keys')
  await expect(g.note).toContainText('I’ll go last');await expect(g.note).toContainText('Three clues still to find')
  await g.press('Wilf');await expect(g.status()).toContainText('flour on my hands')
  expect((await g.where()).view,'still at the cabinet').toBe('keys')
  await expect(g.note).toContainText('Two clues still to find')
  await g.press('Edda');await g.press('Nils')
  await expect(g.note).toContainText('Nobody turns a key between Nils and me');await expect(g.note).not.toContainText('still to find')
  // Three keys stay turned. A wrong fourth one lets all of them go.
  const wrong=turnKeys([0,1,2,3])
  await g.tiles(...wrong.slice(0,-1));expect(await g.now('keys')).toEqual([0,1,2])
  await g.tiles(wrong.at(-1));await expect.poll(()=>g.now('keys')).toEqual([])
  expect(await g.done('keys')).toBe(false)
  await g.press('Reset');await g.press('Back');await g.start('Cabinet','keys')
  await g.tiles(...S.keys)
  await expect(title).toHaveText('The spare day');await expect(panel).toContainText('far too much bread');await g.press('Go down to the square')
  await expect(page.locator('h1')).toHaveText('The square')
  await g.walk('The clockworks');await expect.poll(g.marks).toMatchObject({'open cabinet':1})
})

test('Chapter VI, from the empty square to the last page',async({page,baseURL},info)=>{
  const g=await play(page,baseURL,info,save(SQUARE,'lanterns')),{title,panel}=g
  await g.capture('The square');await expect.poll(g.marks).toEqual({})
  await askClock(g,page,'since Saturday night')
  // From one side of the table to the other Pip walks round the supper, not over a chair and through the bread.
  const steps=await page.evaluate(()=>window.bellweather.world.floor.route([.3,.2],[.8,4.1],1.7).path.map(p=>p[2]))
  expect(steps.length).toBeGreaterThan(1);expect(Math.max(...steps)).toBeLessThan(2)

  // The calendar has something to say, and it keeps it until there is light to eat by.
  await g.read('Town calendar','Lamps first');expect(await g.now('calendar')).toBeUndefined()
  await g.read('Notice board','Any other business')
  await g.press('Nils');await expect(g.status()).toContainText('one plug')
  await g.start('Lanterns','lanterns');await expect(g.note).toContainText('one plug')
  // One string over the table, and then one that would have to cross it.
  await g.tiles(3,4);await g.tiles(1,5)
  expect(await g.now('lanterns')).toEqual(lanternStart.map((_,k)=>k===spanOf(3,4)?1:0))
  await g.press('Reset')
  await g.tiles(...S.lanterns);await g.solved(3,'Every lamp is lit')
  await expect(page.locator('body')).toHaveClass(/night/)
  await g.capture('Night');await expect.poll(g.marks).toEqual({lanterns:12})
  await g.press('Close');await askClock(g,page,'Ten to seven')

  // Nobody can miss it now. After that it is only a calendar, and every day they have had already gets an answer.
  await g.press('Town calendar')
  await expect(title).toHaveText('The town calendar');await expect(panel).toContainText('You take your hand off the handle');await g.press('Look at the leaf')
  expect((await g.where()).view).toBe('calendar')
  expect(await g.now('calendar')).toEqual(calendarStart)
  await g.hears(HANDLE,'No.')
  await g.tiles(1,3);await g.hears(HANDLE,'I overslept')
  await g.tiles(1);await g.hears(HANDLE,'That was yesterday')
  await g.tiles(1);await g.hears(HANDLE,'Nobody looks round')
  expect(await g.done('calendar')).toBe(false)
  await g.press('Reset');expect(await g.now('calendar')).toEqual(calendarStart)
  await g.tiles(...S.calendar)

  // How far Pip is from the chair at the table that is theirs.
  const chair=()=>page.evaluate(()=>{const {x,z}=window.bellweather.pip.figure.position;return Math.hypot(x+1.25,z-2.84)})
  // Each page looks at what it is about. The two posts in front of the table step aside for it, with the strings they hold.
  // For the page about the chair the post on the corner goes as well. Through Pip's eyes a phone is too narrow for the far end of the table.
  // The clock and the last page are seen from further off,
  // over the posts, so there every string stays.
  const left=(...gone)=>lanternAnswer.reduce((sum,n,k)=>sum+(spans[k].some(i=>gone.includes(i))?0:n),0)
  await expect(title).toHaveText('Supper');await expect(panel).toContainText('nine hundred loaves');await expect.poll(g.marks).toEqual({lanterns:left(5,7),coat:1})
  await g.beside('longtable',0,.6,0);await g.beside('calendar',.78,.8,.2);await g.beside('sqWilf',0,.9,0);expect(await chair(),'still at the calendar').toBeGreaterThan(eyes?2:3);await g.press('Sit down')
  await expect(title).toHaveText('The empty chair');await expect(panel).toContainText('still cross with him');await expect.poll(g.marks).toEqual({lanterns:left(5,7,8),coat:1,plate:1})
  await g.beside('emptychair',0,.7,0);await g.beside('sqRosa',0,.9,0);if(!(eyes&&g.mobile))await g.beside('sqOtto',0,.9,0);expect(await chair(),'at the table').toBeLessThan(.2);await g.press('Look at the clock')
  await expect(title).toHaveText('Five past seven');await expect(panel).toContainText('Then somebody asks for the butter');await g.beside('calendar',...CLOCK)
  await expect.poll(async()=>(await g.marks()).lanterns).toBe(12);await g.press('Pass the butter')
  await expect(title).toHaveText('The post');await expect(panel).toContainText('nobody remarks on it');await g.beside('longtable',0,.6,0)
  await expect.poll(async()=>(await g.marks()).lanterns).toBe(left(5,7));await g.press('Turn it over')
  await expect(panel).toContainText('Bring the bird.');await expect(panel).toContainText('The End')
  for(const name of ['longtable','emptychair','yourchair','sqRosa','sqWilf','sqNils','sqOtto'])await g.beside(name,0,.7,0)
  await g.beside('calendar',...CLOCK);await expect.poll(async()=>(await g.marks()).lanterns).toBe(12)
  await expect(panel).toContainText('You found 1 of '+pages+' story pages');await expect(panel).toContainText('You never asked for a hint.')
  await g.capture('The End')
  await g.press('Stay a while');expect(await chair(),'just got up').toBeLessThan(1.2)
  await expect(page.locator('#tracker')).toContainText('The town has its days back')
  await expect.poll(g.marks,'every string is back once the page is shut').toMatchObject({lanterns:12,coat:1,plate:1})

  // It is all still there afterwards, and the player is free to walk about.
  await page.reload();await g.idle()
  await expect(page.locator('body')).toHaveClass(/night/)
  expect((await g.save()).done).toMatchObject({drum:true,keys:true,lanterns:true,calendar:true})
  await expect.poll(g.marks).toMatchObject({lanterns:12,coat:1,plate:1})
  await g.press('Rosa');await expect(g.status()).toContainText('given him a plate')
  await g.press('Wilf');await expect(g.status()).toContainText('asleep in his chair')
  await askClock(g,page,'the right time')
  // The lamp has nothing left to point at. The ending is there to be read again, and it is told where it happened.
  await g.walk('The clockworks');await g.press('Hint')
  await expect(g.note).toContainText('Nothing left to solve');await expect(g.note).toContainText((pages-1)+' story pages are still hidden')
  await g.press('Read the ending again');await expect(page.locator('h1')).toHaveText('The square');await expect(title).toHaveText('Supper')
  for(const next of ['Sit down','Look at the clock','Pass the butter','Turn it over','Stay a while'])await g.press(next)
  await g.walk('The clockworks');await g.press('Clocks');await expect(g.status()).toContainText('No two of them agree')
  await g.walk('Clock tower');await g.walk('The clockworks');await g.walk('The square')
})

test('the pins and the keys are worked by hand',async({page,baseURL},info)=>{
  const g=await play(page,baseURL,info,save(WORKS,'drum'))
  // The drum stands where a game that is opened again puts Pip. Nobody could get down from the top of its plinth.
  expect(await page.evaluate(()=>window.bellweather.pip.at.y),'Pip starts on the floor').toBeLessThan(.3)
  // Pip waits right under the cabinet, which still hangs under the roof.
  const ground=()=>page.evaluate(()=>{const {at,floor}=window.bellweather.pip,free=(x,z,y)=>floor.stand(x,z,y)!==null;return {below:free(-.85,1.3,.1),pip:free(at.x,at.z,at.y)}})
  await page.evaluate(()=>{const {pip}=window.bellweather;pip.put(pip.floor,-.85,1.3,0);window.dispatchEvent(new Event('resize'))});await g.idle();expect(await ground()).toEqual({below:true,pip:true})
  // Each pin slides in its own column. A finger that strays sideways does not matter.
  await g.start('Chime drum','drum')
  for(const [c,row] of drumAnswer.entries()){
    const from=await middle(page,'tile'+(c*5+drumStart[c])),to=await middle(page,'tile'+(c*5+row))
    await g.drag(from,[to[0]+(c<3?14:-14),to[1]]);expect((await g.now('drum'))[c],'column '+c).toBe(row)
  }
  await g.drag('tile'+(drumAnswer[0]),[(await middle(page,'tile0'))[0],2]);expect((await g.now('drum'))[0],'as far up as it goes').toBe(4)
  await g.drag('tile4','tile'+drumAnswer[0]);expect(await g.now('drum')).toEqual(drumAnswer)
  await g.tiles(LEVER);await g.about('lowering','going through their pockets','Look at the cabinet')
  // It has come down in front of everybody. Nobody walks through it now, and Pip has stepped aside.
  expect(await ground()).toEqual({below:false,pip:true})

  // The cabinet swings round under the finger and never turns a key by accident.
  expect((await g.where()).view).toBe('keys')
  const facing=()=>page.evaluate(()=>[0,1,2,3].filter(i=>window.bellweather.locate('tile'+i))),first=await facing()
  const [x,y]=await middle(page,'tile'+keySides[0])
  await g.drag([x,y],[x-110,y]);expect(await g.now('keys')).toEqual([]);expect(await facing()).not.toEqual(first)
  await g.drag([x,y],[x+110,y]);expect(await facing()).toEqual(first)
  // A key turns when it is twisted.
  const lock='part/keys/tile'+keySides[0],[cx,cy]=await point(page,lock,0,-.19,.1),[ex]=await point(page,lock,.11,-.19,.1),r=Math.max(12,Math.abs(ex-cx))
  await g.drag(...Array.from({length:7},(_,k)=>[cx+r*Math.sin(k*.45),cy-r*Math.cos(k*.45)]));expect(await g.now('keys')).toEqual([keySides[0]])
})

test('the open cabinet shuts nobody in',async({page,baseURL},info)=>{
  await play(page,baseURL,info,save(WORKS,'lanterns'))
  // From where a game is opened again, on foot to the door of the tower and to the stairs down to the square.
  const short=await page.evaluate(()=>{const {at,foot,floor}=window.bellweather.pip;return [[1.7,-2.5],[-3.2,.7]].map(to=>floor.route([at.x,at.z],to,foot,.3).left)})
  for(const left of short)expect(left).toBeLessThan(.5)
})

// What the button at Pip's feet offers at each stage: where Pip stands, what it says there, and what is said then. The last spot of each opens the puzzle.
const offers={
  // Until the drum is right the cabinet hangs under the roof, and there is nothing to turn.
  drum:[WORKS,[-.6,1.8,Math.PI,'Cabinet','right up to the top'],[1.8,1.6,Math.PI,'Chime drum']],
  // Then the four of them say what the keys are about, and not what they said before.
  keys:[WORKS,[-1.8,3,-Math.PI/2,'Rosa','I’ll go last'],[-1.8,1.7,2,'Cabinet']],
  // In the square Nils tells about the plug, and the lanterns are hung from the ladder.
  lanterns:[SQUARE,[3.2,.4,-Math.PI/2,'Nils','one plug'],[1.9,-1,0,'Lanterns']]
}
for(const [id,[room,...spots]] of Object.entries(offers))test('the button at Pip’s feet offers the right things before '+id,async({page,baseURL},info)=>{
  test.skip(info.project.name!=='laptop','the keyboard is for desktop')
  const g=await play(page,baseURL,info,save(room,id))
  for(const [x,z,yaw,name,says] of spots){
    await page.evaluate(at=>window.bellweather.stand(...at),[x,z,yaw,room===SQUARE?1.7:.3]);await g.idle();await byKey(g,page,name)
    if(says)await expect(g.status()).toContainText(says)
    expect((await g.where()).view).toBe(says?'':id)
  }
})

test('full motion: whoever goes up to the clocks does not walk out of the gate on the way',async({page,baseURL},info)=>{
  await page.emulateMedia({reducedMotion:'no-preference'})
  const g=await play(page,baseURL,info,save(SQUARE,'nothing',{done:Object.fromEntries(order.map(k=>[k,true]))}))
  await g.walk('The clockworks');await g.press('Clocks')
  await expect(g.status()).toContainText('No two of them agree');expect((await g.save()).room).toBe(WORKS)
})

test('the strings and the windows are worked by hand',async({page,baseURL},info)=>{
  const g=await play(page,baseURL,info,save(SQUARE,'lanterns',{pieces:{thursday:true}}))
  // A string is pulled from one post to the next.
  await g.start('Lanterns','lanterns')
  await g.drag('tile0','tile1');expect((await g.now('lanterns'))[spanOf(0,1)]).toBe(1)
  await g.drag('tile0','tile1');expect((await g.now('lanterns'))[spanOf(0,1)]).toBe(2)
  // Not to a post out of line, not across another string, and not to nowhere.
  await g.drag('tile3','tile4');const hung=await g.now('lanterns')
  await g.drag('tile0','tile8');await g.drag('tile1','tile5')
  const [px,py]=await middle(page,'tile6');await g.drag([px,py],[px+34,py-34])
  expect(await g.now('lanterns')).toEqual(hung)
  await g.press('Reset')
  for(let k=0;k<S.lanterns.length;k+=2)await g.drag('tile'+S.lanterns[k],'tile'+S.lanterns[k+1])
  await g.solved(3,'Every lamp is lit')

  // The windows roll, and the handle comes down once however far it is pulled.
  await g.start('Town calendar','calendar')
  for(const [w,from] of calendarStart.entries()){
    const n=windows[w].length,by=(calendarAnswer[w]-from+n)%n,go=by<=n-by?by:by-n,[a,b]=await middle(page,'tile'+(w*2+1))
    // Never more than five at a time, so the finger stays on the screen.
    for(let left=go;left;){const step=Math.sign(left)*Math.min(5,Math.abs(left));await g.drag([a,b],[a,b-step*26]);left-=step}
    expect((await g.now('calendar'))[w],'window '+w).toBe(calendarAnswer[w])
  }
  const [hx,hy]=await middle(page,'tile'+HANDLE);await g.drag([hx,hy],[hx,hy+80])
  await expect(g.title).toHaveText('Supper')
})

test('every post can be filled one wrong way, and Nils says why',async({page,baseURL},info)=>{
  // Which lamps are lit is read off the picture.
  await page.addInitScript(()=>{window.__PAINT__=true})
  // The numbers all fit, but the strings are in two halves. This is that setting, one string short.
  const g=await play(page,baseURL,info,save(SQUARE,'lanterns',{pieces:{lanterns:[1,1,2,0,0,2,0,2,2,1,0]}}))
  await g.start('Lanterns','lanterns');await g.tiles(6);await g.hears(7,'It would need two plugs')
  expect((await g.now('lanterns'))[spanOf(6,7)],'the string stays up').toBe(2);expect(await g.done('lanterns')).toBe(false)
  // The words fade and the reason stays: the three posts that no power gets to are grey.
  await expect(page.locator('#message')).toBeHidden({timeout:40000*patience})
  for(const i of posts.keys())expect(await yellow(page,await point(page,'part/lanterns/tile'+i,-.24,.07,.1))>40,'post '+i+' has power').toBe(![5,6,7].includes(i))
  await g.capture('Two plugs')
  // Nils says it again to anyone who asks, for as long as it is true.
  await g.press('Back');await g.press('Nils');await expect(g.status()).toContainText('two plugs')
  await g.start('Lanterns','lanterns');await g.tiles(6,7);await g.press('Back')
  for(let n=0;n<2;n++){await g.press('Nils');await expect(g.status()).not.toContainText('two plugs')}
})

test('the posts leave everything round them alone until the lanterns are open',async({page,baseURL},info)=>{
  const hung=[2,1,1,0,1,2,0,0,1,1,0],g=await play(page,baseURL,info,save(SQUARE,'lanterns',{pieces:{lanterns:hung}}))
  // What a tap means at a post, and at two corners of the wide target round it, well clear of the post itself.
  const at=(k,...a)=>page.evaluate(([k,a])=>{const {means,point}=window.bellweather;return means(...point('part/lanterns/tile'+k,...a),false)},[k,a])
  const corners=async i=>[await at(i,.48,-.02,-.48),await at(i,-.48,-.02,.48)]
  // From the lane the posts stand one behind the other. So Pip goes up to each of these, and to the middle of some strings,
  // and looks at it from above, where there is only the ground, the table or a wall behind it.
  const over=([x,y],yaw=Math.PI)=>stand(g,page,(x-2)*1.4-1.3*Math.sin(yaw),(y-2)*1.4-1.3*Math.cos(yaw),.9,yaw)
  // Through Pip's own eyes it is only there once Pip looks at it.
  const toward=async k=>{if(eyes){await page.evaluate(k=>window.bellweather.toward('part/lanterns/tile'+k),k);await g.idle()}}
  for(const i of [1,2,3,8]){await over(posts[i]);await toward(i);expect(await at(i),'post '+i).toBe('lanterns');for(const k of await corners(i))expect(k,'beside post '+i).not.toMatch(/lanterns|tile/)}
  for(const n of [0,1,2,4,9]){
    const [[a,b],[c,d]]=spans[n].map(i=>posts[i]);await over([(a+c)/2,(b+d)/2],a===c?(a<2?-1:1)*Math.PI/2:Math.PI);await toward(posts.length+n)
    expect(await at(posts.length+n),'string '+n).not.toMatch(/lanterns|tile/)
  }
  await g.start('Lanterns','lanterns')
  for(const i of [0,1,2,3,8])expect(await corners(i)).toEqual(['tile'+i,'tile'+i])
  for(const n of [0,1,2,3,4,5]){const k=await at(posts.length+n);hung[n]?expect(k).toBe('tile'+(posts.length+n)):expect(k).not.toMatch(/tile/)}
})

test('everybody has two things to say at each stage, and nobody is in two places',async({page,baseURL},info)=>{
  test.skip(info.project.name!=='laptop','the words are the same on every screen')
  test.slow()
  const g=await play(page,baseURL,info,save(WORKS,'drum')),four=['Wilf','Rosa','Edda','Nils'],seven=[...four,'Ines','Otto','Mica'],heard={}
  const visit=async(room,done,more)=>{await page.evaluate(s=>localStorage.setItem('bellweather-1',s),JSON.stringify({...await g.save(),...save(room,'drum'),done,...more}));await page.reload();await g.idle()}
  const all=Object.fromEntries(order.map(k=>[k,true]))
  const listen=async(where,who)=>{for(const name of who)for(let n=0;n<2;n++)(heard[where+name]||=[]).push(await g.hear(()=>g.press(name)))}
  for(const [room,done,who] of [[WORKS,before('drum'),four],[WORKS,before('keys'),four],[SQUARE,before('lanterns'),seven],[SQUARE,before('calendar'),seven],[SQUARE,all,seven.slice(0,-1)]]){
    await visit(room,done)
    await listen(room,who)
  }
  // Anyone who stays a minute by the open cabinet still has company.
  await visit(WORKS,before('keys'),{pieces:{keys:keyOrder.slice(0,3)}});await g.start('Cabinet','keys')
  await g.tiles(...Array(keySides.indexOf(keyOrder[3])).fill(TURN_RIGHT),keyOrder[3]);await g.press('Stay a minute');await listen('open',four)
  for(const [name,lines] of Object.entries(heard)){expect(lines.every(l=>l.length>9),name+' answers every time').toBe(true);expect(new Set(lines).size,name+': '+lines.join(' / ')).toBe(lines.length)}
  // Once the cabinet is open they have all gone down to the square. After supper Mica has gone home and left the napkin.
  await visit(WORKS,before('lanterns'));for(const name of four)expect(await about(g,page,name),name+' in the clockworks').toBe(false)
  await visit(SQUARE,all);expect(await about(g,page,'Mica'),'Mica at the table').toBe(false);await stand(g,page,-.45,1.6,.8)
  const napkin=await page.evaluate(([x,y])=>{for(let r=0;r<16;r+=2)for(let a=0;a<12;a++){const p=[x+r*Math.cos(a/2),y+r*Math.sin(a/2)];if(/^plates/.test(window.bellweather.pokes(...p)||''))return p}},await point(page,'longtable',-.45,.63,.34))
  await g.at(...napkin);await expect(g.status()).toContainText('folded the napkin')
})

test('every part can be reached on the smallest phone',async({page,baseURL},info)=>{
  test.skip(info.project.name!=='phone','a phone is the hard case')
  await page.setViewportSize({width:360,height:640})
  const g=await play(page,baseURL,info,save(WORKS,'drum'))
  const there=async(list,what)=>{for(const i of list)expect(await middle(page,'tile'+i),what+' '+i).not.toBeNull()}
  await g.start('Chime drum','drum');await there(Array.from({length:LEVER+6},(_,i)=>i),'drum');await g.capture('Drum, small')
  for(const [room,goal,name] of [[WORKS,'keys','Cabinet'],[SQUARE,'lanterns','Lanterns'],[SQUARE,'calendar','Town calendar']]){
    await page.evaluate(s=>localStorage.setItem('bellweather-1',s),JSON.stringify({...await g.save(),...save(room,goal,{pieces:{thursday:true}})}));await page.reload();await g.idle()
    await g.start(name,goal);await g.capture(name+', small')
    if(goal==='keys')for(const who of keySides){await there([who,4,5],'key');await g.tiles(TURN_RIGHT)}
    else await there(goal==='lanterns'?posts.map((_,i)=>i):[0,1,2,3,4,5,HANDLE],goal)
  }
  // The four friends can still be spoken to from beside the cabinet.
  expect(lanternAnswer.reduce((a,b)=>a+b)).toBe(12);expect(keyOrder).toHaveLength(4)
})

test('full motion: night comes down, and supper happens while it is being read about',async({page,baseURL},info)=>{
  await page.emulateMedia({reducedMotion:'no-preference'})
  const g=await play(page,baseURL,info,save(SQUARE,'lanterns')),body=page.locator('body')
  await g.start('Lanterns','lanterns');await g.tiles(...S.lanterns.slice(0,-1))
  const p=await middle(page,'tile'+S.lanterns.at(-1));await g.at(...p)
  await expect(page.locator('#note .prize')).toContainText('Every lamp is lit')
  await expect(body).toHaveClass(/night/);await g.out();await g.capture('Lamps lit')
  await g.press('Town calendar');await g.press('Look at the leaf')
  await g.tiles(...S.calendar.slice(0,-1))
  const h=await middle(page,'tile'+HANDLE);await g.at(...h)
  // Asked from inside the page, in the same moment that the words appear. A second later he has hung it up.
  const opening=await page.waitForFunction(()=>document.querySelector('dialog[open] h2')?.textContent==='Supper'&&window.bellweather.mended())
  expect(await opening.jsonValue(),'he still has his coat on').not.toHaveProperty('coat')
  await expect.poll(async()=>(await g.marks()).coat,'the coat is hung up').toBe(1);await expect.poll(g.marks).not.toHaveProperty('plate')
  await g.click(g.button('Sit down'));await expect(g.title).toHaveText('The empty chair')
  await expect.poll(async()=>(await g.marks()).plate,'the plate is put down').toBe(1)
  for(const [button,then] of [['Look at the clock','Five past seven'],['Pass the butter','The post']]){await g.click(g.button(button));await expect(g.title).toHaveText(then)}
  await g.click(g.button('Turn it over'));await expect(g.panel).toContainText('The End')
})

test('the page about Thursday leaves the day and the handle in sight',async({page,baseURL},info)=>{
  const phone=info.project.name==='phone'
  if(phone)await page.setViewportSize({width:360,height:640})
  const g=await play(page,baseURL,info,save(SQUARE,'calendar'))
  await g.press('Town calendar');await expect(g.title).toHaveText('The town calendar');await g.idle()
  await g.beside('calendar',-.12,1.42,.1);await g.beside('calendar',.78,1.18,.2)
  // However it is shut, the calendar's own paper is there afterwards.
  if(phone)await g.press('Look at the leaf')
  else{await page.waitForFunction(()=>!document.querySelector('[data-new]'));await page.keyboard.press('Escape')}
  await g.idle();await expect(g.panel).toBeHidden();await expect(g.note).toContainText('Turn each window')
  expect((await g.where()).view).toBe('calendar')
})
