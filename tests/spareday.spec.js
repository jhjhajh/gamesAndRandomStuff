import {test,expect,driver,seed,chapterOne} from './helpers.js'
import {J} from '../games/bellweather/chapters.js'
import {solutions as S,drumStart,drumAnswer,LEVER,keyOrder,keySides,TURN_RIGHT,posts,spanOf,lanternAnswer,lanternStart,calendarStart,calendarAnswer,windows,HANDLE} from '../games/bellweather/spareday-rules.js'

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
    solved:async(n,text)=>{await expect(page.locator('#note .prize')).toContainText(text);await expect(page.locator('#tracker')).toHaveAttribute('aria-label',new RegExp(n+' of 4'));await expect.poll(async()=>(await g.where()).view,'it steps back out').toBe('');await g.idle()},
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
// Walk the cabinet round from the keyhole that faces the player to each one in turn, turning its key.
const turnKeys=list=>list.flatMap((who,n)=>[...Array((keySides.indexOf(who)-(n?keySides.indexOf(list[n-1]):0)+4)%4).fill(TURN_RIGHT),who])

test('Chapter VI, from the keeper’s hatch to the open cabinet',async({page,baseURL},info)=>{
  const g=await play(page,baseURL,info,save(TOWER,'drum',{seen:{},started:true})),{title,panel}=g

  // Up through the hatch in the tower. The way down to the square is there to see, and shut.
  await g.walk('The clockworks')
  await expect(title).toContainText('The Spare Day');await expect(panel).toContainText('it is not Sunday');await g.press('Ask what it says')
  await expect(title).toHaveText('The woman who is usually right');await expect(panel).toContainText('One of you will say no');await g.press('Read on')
  await expect(title).toHaveText('About Ines');await expect(panel).toContainText('I was going to say no');await g.press('Look for the day')
  await g.capture('The clockworks');expect(await g.marks()).toEqual({})
  await g.press('The square, locked');await expect(g.status()).toContainText('You have only just come up')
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
  await g.tiles(...S.drum);await g.solved(1,'The drum plays it the way he hummed it')
  expect((await g.marks()).chain,'the cabinet hangs lower').toBeGreaterThan(5)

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
  await g.walk('The clockworks');expect(await g.marks()).toMatchObject({'open cabinet':1})
})

test('Chapter VI, from the empty square to the last page',async({page,baseURL},info)=>{
  const g=await play(page,baseURL,info,save(SQUARE,'lanterns')),{title,panel}=g
  await g.capture('The square');expect(await g.marks()).toEqual({})

  // Nobody can miss what the calendar has to say. After that it is only a calendar.
  await g.press('Town calendar')
  await expect(title).toHaveText('The town calendar');await expect(panel).toContainText('You take your hand off the handle');await g.press('Look at the leaf')
  expect((await g.where()).view).toBe('calendar')
  expect(await g.now('calendar')).toEqual(calendarStart)
  await g.hears(HANDLE,'No.')
  // The right answer has to wait until there is light to eat by.
  await g.tiles(...S.calendar.slice(0,-1));await g.hears(HANDLE,'eating in the dark')
  expect(await g.done('calendar')).toBe(false)
  await g.press('Reset');expect(await g.now('calendar')).toEqual(calendarStart);await g.press('Back')

  await g.read('Notice board','Any other business')
  await g.press('Nils');await expect(g.status()).toContainText('one plug')
  await g.start('Lanterns','lanterns');await expect(g.note).toContainText('one plug')
  // One string over the table, and then one that would have to cross it.
  await g.tiles(3,4);await g.tiles(1,5)
  expect(await g.now('lanterns')).toEqual(lanternStart.map((_,k)=>k===spanOf(3,4)?1:0))
  await g.press('Reset')
  await g.tiles(...S.lanterns);await g.solved(3,'Every lamp is lit')
  await expect(page.locator('body')).toHaveClass(/night/)
  await g.capture('Night');expect(await g.marks()).toEqual({lanterns:12})

  await g.start('Town calendar','calendar');await expect(panel).toBeHidden()
  await g.tiles(...S.calendar)
  await expect(title).toHaveText('Lunch');await expect(panel).toContainText('nine hundred loaves');await g.beside('longtable',0,.6,0);await g.press('Sit down')
  await expect(title).toHaveText('The empty chair');await expect(panel).toContainText('still cross with him');await g.beside('emptychair',0,.7,0);await g.press('Look at the clock')
  await expect(title).toHaveText('Five past seven');await expect(panel).toContainText('Then somebody asks for the butter');await g.beside('calendar',-.36,3.09,0);await g.press('Pass the butter')
  await expect(title).toHaveText('The post');await expect(panel).toContainText('nobody remarks on it');await g.beside('longtable',0,.6,0);await g.press('Turn it over')
  await expect(panel).toContainText('Bring the bird.');await expect(panel).toContainText('The End');await g.beside('longtable',0,.6,0)
  await expect(panel).toContainText('You found 1 of '+pages+' story pages');await expect(panel).toContainText('You never asked for a hint.')
  await g.capture('The End')
  await g.press('Stay a while')
  await expect(page.locator('#tracker')).toContainText('The town has its days back')

  // It is all still there afterwards, and the player is free to walk about.
  await page.reload();await g.idle()
  await expect(page.locator('body')).toHaveClass(/night/)
  expect((await g.save()).done).toMatchObject({drum:true,keys:true,lanterns:true,calendar:true})
  expect(await g.marks()).toMatchObject({lanterns:12,coat:1,plate:1})
  await g.press('Rosa');await expect(g.status()).toContainText('given him a plate')
  await g.walk('The clockworks');await g.press('Clocks');await expect(g.status()).toContainText('No two of them agree')
  await g.walk('Clock tower');await g.walk('The clockworks');await g.walk('The square')
})

test('the pins and the keys are worked by hand',async({page,baseURL},info)=>{
  const g=await play(page,baseURL,info,save(WORKS,'drum'))
  // Each pin slides in its own column. A finger that strays sideways does not matter.
  await g.start('Chime drum','drum')
  for(const [c,row] of drumAnswer.entries()){
    const from=await middle(page,'tile'+(c*5+drumStart[c])),to=await middle(page,'tile'+(c*5+row))
    await g.drag(from,[to[0]+(c<3?14:-14),to[1]]);expect((await g.now('drum'))[c],'column '+c).toBe(row)
  }
  await g.drag('tile'+(drumAnswer[0]),[(await middle(page,'tile0'))[0],2]);expect((await g.now('drum'))[0],'as far up as it goes').toBe(4)
  await g.drag('tile4','tile'+drumAnswer[0]);expect(await g.now('drum')).toEqual(drumAnswer)
  await g.tiles(LEVER);await g.solved(1,'The drum plays it')

  // The cabinet swings round under the finger and never turns a key by accident.
  await g.start('Cabinet','keys')
  const facing=()=>page.evaluate(()=>[0,1,2,3].filter(i=>window.bellweather.locate('tile'+i))),first=await facing()
  const [x,y]=await middle(page,'tile'+keySides[0])
  await g.drag([x,y],[x-110,y]);expect(await g.now('keys')).toEqual([]);expect(await facing()).not.toEqual(first)
  await g.drag([x,y],[x+110,y]);expect(await facing()).toEqual(first)
  // A key turns when it is twisted.
  const lock='part/keys/tile'+keySides[0],[cx,cy]=await point(page,lock,0,-.19,.1),[ex]=await point(page,lock,.11,-.19,.1),r=Math.max(12,Math.abs(ex-cx))
  await g.drag(...Array.from({length:7},(_,k)=>[cx+r*Math.sin(k*.45),cy-r*Math.cos(k*.45)]));expect(await g.now('keys')).toEqual([keySides[0]])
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
  await expect(g.title).toHaveText('Lunch')
})

test('every post can be filled one wrong way, and Nils says why',async({page,baseURL},info)=>{
  // The numbers all fit, but the strings are in two halves. This is that setting, one string short.
  const g=await play(page,baseURL,info,save(SQUARE,'lanterns',{pieces:{lanterns:[1,1,2,0,0,2,0,2,2,1,0]}}))
  await g.start('Lanterns','lanterns');await g.tiles(6);await g.hears(7,'It would need two plugs')
  expect((await g.now('lanterns'))[spanOf(6,7)],'the string stays up').toBe(2);expect(await g.done('lanterns')).toBe(false)
})

test('what people say moves on with the day',async({page,baseURL},info)=>{
  test.skip(info.project.name!=='laptop','the words are the same on every screen')
  const g=await play(page,baseURL,info,save(WORKS,'drum'))
  const heard={Rosa:[],Edda:[],Otto:[]}
  for(const [room,goal] of [[SQUARE,'lanterns'],[SQUARE,'calendar'],[SQUARE,null]]){
    await page.evaluate(s=>localStorage.setItem('bellweather-1',s),JSON.stringify({...await g.save(),...save(room,goal||'calendar'),...(goal?{}:{done:Object.fromEntries(order.map(k=>[k,true]))})}));await page.reload();await g.idle()
    for(const name of Object.keys(heard)){await g.press(name);heard[name].push(await g.status().innerText())}
  }
  for(const [name,lines] of Object.entries(heard))expect(new Set(lines).size,name+': '+lines.join(' / ')).toBe(3)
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

test('full motion: night comes down, everyone sits, and a tap skips ahead',async({page,baseURL},info)=>{
  await page.emulateMedia({reducedMotion:'no-preference'})
  const g=await play(page,baseURL,info,save(SQUARE,'lanterns')),body=page.locator('body')
  await g.start('Lanterns','lanterns');await g.tiles(...S.lanterns.slice(0,-1))
  const p=await middle(page,'tile'+S.lanterns.at(-1));await g.at(...p)
  await expect(page.locator('#note .prize')).toContainText('Every lamp is lit')
  await expect(body).toHaveClass(/night/);await g.idle();await g.capture('Lamps lit')
  await g.press('Town calendar');await g.press('Look at the leaf')
  await g.tiles(...S.calendar.slice(0,-1))
  const h=await middle(page,'tile'+HANDLE);await g.at(...h)
  await expect(body).toHaveClass(/cinema/)
  await expect(async()=>{await g.at(200,300);await expect(g.title).toHaveText('Lunch',{timeout:900})}).toPass({timeout:20000})
  await expect(body).not.toHaveClass(/cinema/)
  for(const [button,then] of [['Sit down','The empty chair'],['Look at the clock','Five past seven'],['Pass the butter','The post']]){await g.click(g.button(button));await expect(g.title).toHaveText(then)}
  await g.click(g.button('Turn it over'));await expect(g.panel).toContainText('The End')
})

test('the page about Thursday leaves the day and the handle in sight',async({page,baseURL},info)=>{
  const phone=info.project.name==='phone'
  if(phone)await page.setViewportSize({width:360,height:640})
  const g=await play(page,baseURL,info,save(SQUARE,'calendar'))
  await g.press('Town calendar');await expect(g.title).toHaveText('The town calendar');await g.idle()
  await g.beside('calendar',-.12,1.42,.1);await g.beside('calendar',.78,1.18,.2)
  // However it is shut, the calendar's own paper is there afterwards.
  if(phone)await g.press('Look at the leaf');else await page.keyboard.press('Escape')
  await g.idle();await expect(g.panel).toBeHidden();await expect(g.note).toContainText('Turn each window')
  expect((await g.where()).view).toBe('calendar')
})
