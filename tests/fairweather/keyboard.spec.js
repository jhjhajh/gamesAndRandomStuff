import {test,expect,seed,driver,before,been,RAIN,WIND,SUN} from './helpers.js'
import {J} from '../../games/fairweather/places.js'
import {stand} from '../../games/fairweather/station-rules.js'

// The whole game can be played without a mouse: arrows move a ring from part to part and Enter presses what is in it. Outside a puzzle
// the same keys walk, the numbers take a jar, and Space uses whatever Pip stands in front of.
const keys=test.extend({page:async({page},use,info)=>{test.skip(info.project.name!=='laptop','keyboard play is for desktop');await use(page)}})
const typist=(page,info)=>{
  const g=driver(page,info),key=async k=>{await page.keyboard.press(k);await g.idle()}
  // The ring goes from part to part by comparing where it is with where the next one is.
  const ring=async target=>{
    for(let n=0,last='';n<24;n++){
      const {cursor}=await g.where();if(cursor===target)return
      if(!cursor){await key('ArrowRight');continue}
      const [a,b]=await page.evaluate(([c,t])=>[window.fairweather.locate(c),window.fairweather.locate(t)],[cursor,target]),dx=b.x-a.x,dy=b.y-a.y,flat=Math.abs(dx)>Math.abs(dy)
      const ways=[flat?dx>0?'ArrowRight':'ArrowLeft':dy>0?'ArrowDown':'ArrowUp',flat?dy>0?'ArrowDown':'ArrowUp':dx>0?'ArrowRight':'ArrowLeft']
      await key(last===cursor?ways[1]:ways[0]);last=cursor
    }
    throw new Error('the ring never gets to '+target)
  }
  // Everything in sight has a button for the Tab key. What is out of the picture needs a turn of the head first.
  const sign=async name=>{
    const b=page.locator('.spot:not([hidden])').and(page.getByRole('button',{name}));for(let n=0;n<8&&!await b.first().isVisible();n++)await key('e')
    await b.first().focus();await key('Enter')
  }
  return {g,key,ring,sign}
}

keys('the umbrella stand with nothing but the keyboard',async({page},info)=>{
  await seed(page,{room:1,done:before('stand')});await page.goto('');const {g,key,ring,sign}=typist(page,info);await g.idle()
  await sign('Umbrella stand');expect((await g.where()).view).toBe('stand')
  await expect(page.locator('#cursor')).toBeHidden();await key('ArrowRight');await expect(page.locator('#cursor')).toBeVisible()
  for(const k of ['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'])await key(k)
  expect((await g.where()).view,'arrows do not leave a puzzle').toBe('stand')
  for(const i of stand.steps){await ring('tile'+i);await key('Enter')}
  expect((await g.save()).done.stand).toBe(true)
})

keys('the little weather house with nothing but the keyboard: numbers for the jars, Tab or Space for what gets the weather',async({page},info)=>{
  await seed(page,{room:1,done:before('fine')});await page.goto('');const {g,key,sign}=typist(page,info),chip=page.locator('#use');await g.idle()
  const hold=async jar=>{const {hand}=await g.where();if(hand!==jar)await key(String((jar<0?hand:jar)+1));expect((await g.where()).hand).toBe(jar)}
  const part=async(name,jar=-1)=>{await hold(jar);await sign(name)}
  await part('Kettle',RAIN)
  // Up to the stove on foot. Space uses whatever Pip stands in front of, or pours on it.
  const upTo=async name=>{
    await g.game('face',name);await g.idle()
    for(let n=0;n<14&&!(await chip.isVisible()&&(await chip.innerText()).includes(name));n++){await page.keyboard.down('w');await page.waitForTimeout(140);await page.keyboard.up('w');await g.idle()}
  }
  await upTo('Stove')
  await hold(SUN);await expect(chip).toContainText('Sun: Stove');await key(' ');expect((await g.save()).pieces.fine,'steam').toEqual([1,1,1,0,1,0,0])
  await part('Kettle');await part('Hatch',SUN);await part('Hatch');await part('Hatch',WIND);expect((await g.save()).done.fine).toBe(true)
  // The story ends outside. A door is used like everything else, with bare hands.
  await g.skip();while(await page.locator('dialog[open]').isVisible())await key('Enter')
  expect((await g.where()).room).toBe(0);await hold(-1);await upTo(J.rooms[1].name);await key(' ');expect((await g.where()).room).toBe(1)
})

keys('the same number puts a jar away again, and so does Escape',async({page},info)=>{
  await seed(page,{room:1,done:before('fine')});await page.goto('');const {g,key}=typist(page,info),hand=async()=>(await g.where()).hand;await g.idle()
  await key('2');expect(await hand()).toBe(1);await key('2');expect(await hand()).toBe(-1);await key('3');expect(await hand()).toBe(2);await key('Escape');expect(await hand()).toBe(-1)
})

keys('every button of the game has a key, and Escape comes back from all of them',async({page},info)=>{
  await seed(page,{room:0,done:before('fine'),notes:{ledger:['','']},seen:been(0,1)});await page.goto('');const {g,key}=typist(page,info),dlg=page.locator('dialog');await g.idle()
  for(const [k,words] of [['j','Notebook'],['m','Map']]){await key(k);await expect(dlg.locator('h2')).toHaveText(words);await key('Escape');await expect(dlg).toBeHidden()}
  await key('h');await expect(g.note).toBeVisible();await key('Escape');await expect(g.note).toBeHidden()
  const {eyes}=await g.where();await key('v');expect((await g.where()).eyes).toBe(!eyes);await key('v');expect((await g.where()).eyes).toBe(eyes)
  await key('l');await expect(page.locator('body')).toHaveClass(/marks/);await key('l')
  // On the map the places are buttons like all others.
  await key('m');await page.locator('.map button').filter({hasText:'Station'}).focus();await key('Enter');await expect(dlg).toBeHidden();expect((await g.where()).room).toBe(0)
})
