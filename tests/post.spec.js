import {test,expect,driver,seed,chapterOne} from './helpers.js'
import {J} from '../games/bellweather/chapters.js'

// Mica's lost post: six letters somewhere on the island, addressed by what a house looks like.
const solved=before=>Object.fromEntries([...chapterOne,'register','dial',...J.ids.slice(0,J.ids.indexOf(before))].map(id=>[id,true]))
// Stand in front of a thing, about this far from it, looking at it.
const before=(page,kind,i,off)=>page.evaluate(([kind,i,off])=>{
  const b=window.bellweather,o=kind==='letter'?b.post.found[i]:b.post.porches[i].leaf;o.updateWorldMatrix(true,false)
  const m=o.matrixWorld.elements,n=[m[8],m[10]],l=Math.hypot(...n),x=m[12],z=m[14];b.stand(x+n[0]/l*off,z+n[1]/l*off,Math.atan2(-n[0],-n[1]),m[13]);return o.userData.poke.sound+o.id
},[kind,i,off])
const post=async g=>(await g.save()).post

test('six letters without a name find their houses, and Pip gets a cap',async({page,baseURL},info)=>{
  const g=driver(page,info),dialog=page.locator('dialog'),said=page.locator('#message')
  await seed(page,{room:0,done:solved('sorting')});await page.goto(baseURL);await g.idle()
  const letters=await page.evaluate(()=>window.bellweather.post.letters.map(l=>l.slice(0,2)))
  for(const [i,[,front]] of letters.entries()){
    const it=await before(page,'letter',i,2.6);await g.idle();await g.poke(it)
    await expect(dialog).toContainText(front);await g.press('Put it in the bag')
    expect((await post(g))[i],'letter '+i+' is in the bag').toBe(1)
  }
  // They are all in the bag, and a wrong door leaves them there.
  await g.press('Lost post');for(const [,front] of letters)await expect(dialog).toContainText(front);await g.press('Close')
  const wrong=await before(page,'door',0,2.4);await g.idle();await g.poke(wrong,'There is a mat now');expect(Object.values(await post(g))).toEqual([1,1,1,1,1,1])
  for(const [i,[house]] of letters.entries()){
    const door=await before(page,'door',house,2.4);await g.idle();await g.poke(door);expect((await post(g))[i],'letter '+i+' has arrived').toBe(2)
    await expect(said).toBeVisible()
  }
  // Once the last door has finished talking, Mica comes with something.
  await expect(dialog).toContainText('It is a size too small',{timeout:60000});await g.press('Put it on')
  expect((await post(g)).cap).toBe(1);expect(await page.evaluate(()=>window.bellweather.pip.wears==='capped')).toBe(true)
  await page.reload();await g.idle();expect((await post(g)).cap).toBe(1);await expect(dialog).toBeHidden()
  expect(await page.evaluate(()=>window.bellweather.pip.wears==='capped'),'the cap stays on').toBe(true)
  await g.press('Clue book');await expect(dialog).toContainText('6 of 6 delivered')
})

test('a tap beside a letter puts it in the bag as well, and Mica has the same to say',async({page,baseURL},info)=>{
  const g=driver(page,info),dialog=page.locator('dialog')
  await seed(page,{room:0,done:{mail:true,enter:true}});await page.goto(baseURL);await g.idle()
  const it=await before(page,'letter',2,2.6);await g.idle();await g.poke(it);await expect(dialog).toBeVisible()
  await page.waitForFunction(()=>!document.querySelector('dialog[data-new]'))
  const {x,y}=await dialog.boundingBox();await g.at(x/2,y+40);await expect(dialog).toBeHidden()
  await expect(page.locator('#message')).toContainText('says Mica');expect((await post(g))[2]).toBe(1)
})

test('two of the letters lie across the river, in sight and out of reach',async({page,baseURL},info)=>{
  const g=driver(page,info)
  await seed(page,{room:0,done:{mail:true,enter:true}});await page.goto(baseURL);await g.idle()
  const ways=await page.evaluate(()=>{
    const {pip,world:{floor,pull},post,stand}=window.bellweather;stand(-20,19,3,2)
    return post.found.map(o=>{o.updateWorldMatrix(true,false);const m=o.matrixWorld.elements;return floor.route([pip.at.x,pip.at.z],[m[12],m[14]],pip.foot,1.1,pull).left<1.6})
  })
  expect(ways).toEqual([true,true,true,true,false,false])
  // From the bolted gate the sixth can be seen on its fence.
  await page.evaluate(()=>{const {x,z,y}=window.bellweather.world.town.wicket;window.bellweather.stand(x+.1,z+1.5,2.6,y+.3)});await g.idle()
  await page.evaluate(()=>{const b=window.bellweather,o=b.post.found[5];b.post.found.forEach(p=>{p.visible=p===o})})
  await g.poke('paper','You cannot reach it from here');expect(await post(g)).toEqual({})
})

test('the cap is worn once it is earned and not before, indoors as well',async({page,baseURL},info)=>{
  const g=driver(page,info),worn=()=>page.evaluate(()=>window.bellweather.pip.wears==='capped')
  await seed(page,{room:1,done:{mail:true,enter:true}});await page.goto(baseURL);await g.idle();expect(await worn()).toBe(false)
  await page.evaluate(()=>{const s=JSON.parse(localStorage.getItem('bellweather-1'));localStorage.setItem('bellweather-1',JSON.stringify({...s,post:{0:2,1:2,2:2,3:2,4:2,5:2,cap:1}}))})
  await page.reload();await g.idle();expect(await worn()).toBe(true)
})

test('there is room for two on a bench, and walking on gets Pip up',async({page,baseURL},info)=>{
  const g=driver(page,info)
  await seed(page,{room:0,done:{mail:true,enter:true},post:{2:2}});await page.goto(baseURL);await g.idle()
  const seated=()=>page.evaluate(()=>!!window.bellweather.pip.seat)
  await page.evaluate(()=>window.bellweather.stand(48.6,27.1,1.27,8));await g.idle();await g.poke('wood','It fits in one look');expect(await seated()).toBe(true)
  await page.keyboard.down('w');await expect.poll(seated).toBe(false);await page.keyboard.up('w');await g.idle()
})
