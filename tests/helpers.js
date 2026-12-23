import {test as base,expect} from '@playwright/test'

// Every test gets a page that serves the built game and exposes the test hook.
export const test=base.extend({
  page:async({page,baseURL},use)=>{
    if(new URL(baseURL).hostname==='games.invalid'){
      await page.route(baseURL,r=>r.fulfill({path:process.env.GAME_HTML||'dist/bellweather.html',contentType:'text/html'}))
    }
    await page.addInitScript(()=>{window.__BW_TEST__=true})
    const errors=[]
    page.on('pageerror',e=>errors.push(e.message))
    await use(page)
    expect(errors,'uncaught page errors').toEqual([])
  }
})
export {expect}

export const chapterOne=['mail','enter','photos','pipes','music','train','light','drawers','film','final']

// Seed a save before the first load only, so reloads keep the game's own progress.
export async function seed(page,state,{quiet=true}={}){
  await page.addInitScript(([s,q])=>{
    if(sessionStorage.seeded)return
    localStorage.setItem('bellweather-1',s)
    if(q)localStorage.setItem('quiet','yes')
    sessionStorage.seeded=1
  },[JSON.stringify({pieces:{},items:[],notes:{},physical:true,v8:true,linked:true,fitted:{},started:true,turned:true,...state}),quiet])
}

export function driver(page,info){
  const mobile=info.project.use.hasTouch
  const button=name=>page.getByRole('button',{name,exact:typeof name==='string'})
  const click=target=>mobile?target.tap():target.click()
  const at=(x,y)=>mobile?page.touchscreen.tap(x,y):page.mouse.click(x,y)
  const idle=()=>expect.poll(()=>page.evaluate(()=>window.bellweather?.idle()),{message:'scene settles'}).toBe(true)
  // Tap something in the scene by its name, turning the room until it comes into view.
  const look=async name=>{
    for(let turn=0;turn<4;turn++){
      const p=await page.evaluate(n=>window.bellweather.find(n),name)
      if(p){await at(p.x,p.y);await idle();return}
      await click(button('Rotate right'));await idle()
    }
    throw new Error(name+' cannot be tapped from any side')
  }
  // Names of things in the scene are tapped there. Everything else is a button on the page.
  const press=async name=>{
    const scene=typeof name==='string'&&await page.evaluate(n=>!document.querySelector('dialog').open&&window.bellweather.knows(n),name)
    if(scene)return look(name)
    await click(button(name));await idle()
  }
  // Look at something and use it: read the clue, or start the puzzle.
  const open=async name=>{
    await press(name)
    const action=page.locator('#action')
    if(await action.isVisible()&&!await page.locator('dialog').isVisible()){await click(action);await idle()}
  }
  // Tap a part of the scene by name, at a point the scene confirms is uncovered.
  const hit=async(...keys)=>{
    for(const key of keys){
      let p=null
      await expect.poll(async()=>(p=await page.evaluate(k=>window.bellweather.locate(k),key)),{message:'locate '+key}).not.toBeNull()
      await at(p.x,p.y)
      await idle()
    }
  }
  const tiles=(...ids)=>hit(...ids.map(i=>'tile'+i))
  const where=()=>page.evaluate(()=>window.bellweather.where())
  const save=()=>page.evaluate(()=>window.bellweather.save())
  const status=()=>page.getByRole('status')
  const capture=async name=>info.attach(name,{body:await page.screenshot(),contentType:'image/png'})
  return {mobile,button,click,press,look,open,hit,tiles,idle,where,save,status,capture,at}
}
