import {test as base,expect} from '@playwright/test'
import {patience} from '../playwright.config.js'
import {quick,unpainted} from './quick.js'

// The game comes from the file that was just built, unless the tests play one that is on a website already.
export const built=baseURL=>new URL(baseURL).hostname==='games.invalid'
// With EYES=1 everything is played through Pip's own eyes.
export const eyes=process.env.EYES==='1'
export const serve=async(page,baseURL)=>{if(built(baseURL))await page.route(baseURL,r=>r.fulfill({path:process.env.GAME_HTML||'dist/bellweather.html',contentType:'text/html'}))}

// Every test gets a page that serves the game and exposes the test hook.
export const test=base.extend({
  page:async({page,baseURL},use,info)=>{
    await serve(page,baseURL)
    // A page that notices a newer save opens itself again. If that happens during a reload, the browser gives up on it. Then ask again, once the page is there.
    const reload=page.reload.bind(page)
    page.reload=async o=>{
      for(let n=0;;n++)try{return await reload(o)}catch(e){
        if(n>2||!/NS_BINDING_ABORTED|NS_ERROR_FAILURE|ERR_ABORTED/.test(e.message))throw e
        await page.waitForLoadState().catch(()=>{});await page.waitForTimeout(500)
      }
    }
    const errors=[],lost=[]
    page.on('pageerror',e=>errors.push(e.message))
    await page.exposeFunction('__lost',text=>lost.push(text))
    await page.addInitScript(()=>{
      window.__BW_TEST__=true
      // Whatever a test is about, a message that shows has to be somewhere it can be read.
      addEventListener('DOMContentLoaded',()=>{
        const box=document.querySelector('#message'),look=()=>{
          if(!box.hidden&&box.className==='speech')window.__heard=box.textContent
          requestAnimationFrame(()=>requestAnimationFrame(()=>{
            const {left,top,right,bottom,width}=box.getBoundingClientRect()
            if(width&&(left<-1||top<-1||right>innerWidth+1||bottom>innerHeight+1))window.__lost(box.textContent+' at '+[left,top,right,bottom].map(Math.round))
          }))
        }
        if(box)new MutationObserver(look).observe(box,{attributes:true,childList:true,characterData:true,subtree:true})
      })
    })
    if(eyes)await page.addInitScript(()=>{if(!sessionStorage.eyed){localStorage.setItem('eyes','yes');sessionStorage.eyed=1}})
    // The game is drawn in software here. Few dots are enough where nobody compares pictures, and three times as fast.
    if(info.project.name!=='visual')await page.addInitScript(()=>{window.__BW_DOTS__=90000})
    if(quick&&info.project.name!=='visual')await page.addInitScript(unpainted,quick)
    // A machine that draws slowly can take longer over one tap than a message stays up. Here they stay longer, and twice as long again with full motion.
    if(info.project.name!=='visual')await page.addInitScript(words=>{const later=window.setTimeout.bind(window);window.setTimeout=(f,ms,...a)=>later(f,ms<1000?ms:ms*(ms<4000?4:words),...a)},patience>1?8:4)
    await use(page)
    if(!info.annotations.some(a=>a.type==='may fail to draw'))expect(errors,'uncaught page errors').toEqual([])
    expect(lost,'messages drawn off the screen').toEqual([])
    // A light that was merged into the scenery can change colour without anyone seeing it.
    const stale=page.isClosed()?[]:await page.evaluate(()=>window.bellweather?.stale?.()||[]).catch(()=>[])
    expect(stale,'parts recoloured, moved or hidden where nobody can see it').toEqual([])
  }
})
// What only the camera outside can get wrong.
export const fromOutside=[eyes,'this is about the view from outside']
// What only depends on how things are at rest is not looked at once more with full motion.
export const atRest=[patience>1,'nothing in here moves']
export {expect,patience}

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
  // The game takes a second tap in the spot of a button that was just pressed for the rest of a double tap.
  const at=async(x,y)=>{await page.waitForFunction(([x,y])=>!window.bellweather?.echo?.(x,y),[x,y]);return mobile?page.touchscreen.tap(x,y):page.mouse.click(x,y)}
  // Some tests switch to full motion by themselves, and without a graphics card a single picture can take a second or two.
  const idle=()=>expect.poll(()=>page.evaluate(()=>window.bellweather?.idle()),{message:'scene settles',timeout:135000}).toBe(true)
  // Tap something in the scene by its name, turning the room until it comes into view. Out of doors nothing turns:
  // Pip goes up to the thing and the camera looks at it, from another side each time. In the end Pip also steps aside,
  // because on a narrow screen something small can hide behind them.
  const look=async name=>{
    for(let turn=0;turn<13;turn++){
      const p=await page.evaluate(n=>window.bellweather.find(n),name)
      if(p){await at(p.x,p.y);await idle();return}
      // Out of sight from a close-up: step back first, then walk round the room.
      // A solved puzzle steps back by itself, so the button may be gone by the time it is pressed.
      const near=await where();if(near.view||near.focus){await button('Back')[mobile?'tap':'click']({timeout:3000}).catch(()=>{});await idle();continue}
      if(near.wild||near.eyes){
        const ways=near.eyes?[[0],[0,.7],[.5],[-.5],[0,1.5],[.9,.6],[-.9,.6],[1.4],[-1.4],[2,.6],[-2,.6],[3.1],[0,3]]:[[.6],[-.6],[0],[1.3],[-1.3],[2.4],[3.1],[0,1],[0,-1],[-1.3,1],[1.3,-1],[2.4,2],[-2.4,-2]]
        if(!await page.evaluate(([n,a])=>window.bellweather.face(n,...a),[name,ways[turn]||[0]]))break;await idle();continue
      }
      if(turn>4)break
      await click(button('Rotate right'));await idle()
    }
    throw new Error(name+' cannot be tapped from any side')
  }
  // Names of things in the scene are tapped there. Everything else is a button on the page.
  const press=async name=>{
    const scene=typeof name==='string'&&await page.evaluate(n=>!document.querySelector('dialog').open&&window.bellweather.knows(n),name)
    if(scene)return look(name)
    // Out of doors there are no buttons for turning. The same keys swing the camera.
    if(/^Rotate/.test(name)&&(({wild,eyes})=>wild||eyes)(await where())){for(let i=0;i<2;i++)await page.keyboard.press(name==='Rotate left'?'q':'e');return idle()}
    await click(button(name));await idle()
  }
  // The sound has a button of its own. On a phone it is a line in the menu.
  const sound=async()=>{if(mobile)await press('Menu');await press(mobile?/^Sound /:/^(Mute|Enable) sound$/)}
  const muted=async()=>{
    if(!mobile)return button('Enable sound').isVisible()
    await press('Menu');const off=/Off/.test(await button(/^Sound /).innerText());await press('Continue');return off
  }
  // Taps through whatever is played out until a page opens. The page makes the taps itself: one from outside can come too late and would turn that page.
  const skip=()=>page.evaluate(()=>new Promise(done=>{
    const world=document.querySelector('#world');world.setPointerCapture=()=>{}
    const tap=n=>{
      if(!n||document.querySelector('dialog[open]'))return done()
      if(document.body.classList.contains('cinema'))for(const type of ['pointerdown','pointerup'])world.dispatchEvent(new PointerEvent(type,{pointerId:1,isPrimary:true,bubbles:true,clientX:200,clientY:300}))
      setTimeout(tap,200,n-1)
    };tap(500)
  }))
  const note=page.locator('#note')
  // Open a puzzle, or anything else that answers to one tap.
  const open=press
  // Read a clue where it lies, check what the paper says, and step back.
  const read=async(name,text)=>{
    await press(name)
    await expect(note).toBeVisible()
    if(text)await expect(note).toContainText(text)
    await press('Back')
  }
  // Drag from one part to another, as a finger or a mouse would. Points can be given as [x, y].
  const drag=async(from,...to)=>{
    const spot=async k=>typeof k==='string'?page.evaluate(k=>{const p=window.bellweather.locate(k);return p&&[p.x,p.y]},k):k
    const path=[];for(const k of [from,...to]){const p=await spot(k);expect(p,'locate '+k).not.toBeNull();path.push(p)}
    await page.evaluate(async([path,type])=>{
      const canvas=document.querySelector('canvas'),fire=(name,[x,y])=>canvas.dispatchEvent(new PointerEvent(name,{pointerId:1,pointerType:type,isPrimary:true,bubbles:true,clientX:x,clientY:y,buttons:name==='pointerup'?0:1}))
      canvas.setPointerCapture=()=>{}
      fire('pointerdown',path[0])
      for(let i=1;i<path.length;i++){
        const [a,b]=path.slice(i-1,i+1),n=Math.max(1,Math.min(8,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/14)))
        for(let k=1;k<=n;k++){
          fire('pointermove',a.map((v,j)=>v+(b[j]-v)*k/n))
          await new Promise(requestAnimationFrame)
        }
      }
      fire('pointerup',path.at(-1))
    },[path,mobile?'touch':'mouse'])
    await idle()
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
  // The camera steps back by itself, a moment after a puzzle is solved. Anything looked up before that is somewhere else by the time it is tapped.
  const out=async()=>{await expect.poll(async()=>(await where()).view,{message:'the camera steps back'}).toBe('');await idle()}
  const save=()=>page.evaluate(()=>window.bellweather.save())
  const status=()=>page.getByRole('status')
  // What somebody says to this, once everything has come to rest. By then the words can be gone again on a slow machine.
  const hear=async act=>{await page.evaluate(()=>{window.__heard=''});await act();await idle();return page.evaluate(()=>window.__heard)}
  const capture=async name=>info.attach(name,{body:await page.screenshot(),contentType:'image/png'})
  // Turn a page of the story. The camera is on the thing it is about, and the page leaves that in sight.
  const about=async(what,words,next)=>{
    await expect(page.locator('dialog')).toContainText(words)
    await idle();expect(await page.evaluate(()=>window.bellweather.gaze())).toMatchObject({id:what,clear:true})
    await press(next)
  }
  const who=()=>page.evaluate(()=>window.bellweather.who())
  // Tap whatever makes this sound when it is poked, and read what there is to say about it. With a number behind the sound it is that one thing.
  const poke=async(sound,words)=>{
    const spot=await page.evaluate(s=>{
      const says=(x,y)=>document.elementFromPoint(x,y)?.id==='world'&&!window.bellweather.means(x,y)&&window.bellweather.pokes(x,y)||'',is=(x,y)=>{const o=says(x,y);return /\d$/.test(s)?o===s:o.startsWith(s)}
      for(let y=90;y<innerHeight-90;y+=6)for(let x=6;x<innerWidth-6;x+=6)if(is(x,y)&&is(x+3,y+3)){
        // Not at its very edge. A blade of grass that sways can be in front there.
        const all=[],o=says(x,y);for(let v=y;v<Math.min(y+48,innerHeight-90);v+=6)for(let u=Math.max(6,x-24);u<Math.min(x+48,innerWidth-6);u+=6)if(says(u,v)===o)all.push([u,v])
        const [a,b]=[0,1].map(i=>all.reduce((n,p)=>n+p[i],0)/all.length),off=p=>Math.hypot(p[0]-a,p[1]-b)
        return all.sort((p,q)=>off(p)-off(q))[0]
      }
      return null
    },sound)
    expect(spot,'something in sight that says '+sound).toBeTruthy();await at(...spot)
    if(words)await expect(page.locator('#message')).toContainText(words)
    await idle()
  }
  // Walk this far with a key or with the ring. The page itself lets go: from a slow machine the word comes too late, and Pip walks on meanwhile.
  // It is already watching when the key goes down, or Pip would be off before it starts to measure.
  const walk=async(far,press,release)=>{
    await page.evaluate(far=>{
      const {pip}=window.bellweather,{x,z}=pip.at;let gone=0,still=0
      window.walked=new Promise(done=>{
        const look=()=>{
          const now=Math.hypot(pip.at.x-x,pip.at.z-z);still=now>gone+.001||!pip.busy()?0:still+1;gone=now
          if(gone<far&&still<12)return requestAnimationFrame(look)
          const {run}=pip;pip.keys.clear();pip.stick.fill(0);done({gone,run})
        }
        look()
      })
    },far)
    await press();const result=await page.evaluate(()=>window.walked);await release();await idle();return result
  }
  // Through Pip's own eyes a thing can be out of the picture. Pip turns to it first.
  const turnTo=async name=>{if(eyes&&!await page.evaluate(n=>window.bellweather.find(n),name)){await page.evaluate(n=>window.bellweather.face(n),name);await idle()}}
  return {turnTo,poke,walk,hear,sound,muted,mobile,button,click,press,look,open,read,note,skip,drag,hit,tiles,idle,out,where,save,status,capture,at,about,who}
}
