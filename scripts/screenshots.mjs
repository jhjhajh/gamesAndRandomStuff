// Visual review: open puzzles or whole rooms at laptop and phone size and save a picture.
// npm run build && npm run shots [ids or room:N]  →  screenshots/<size>-<name>.png
// With EYES=1 everything is seen through Pip's own eyes.
import {chromium} from '@playwright/test'
import {readFileSync,mkdirSync} from 'node:fs'
import {J,FIRST} from '../games/bellweather/chapters.js'

const html=readFileSync(process.env.GAME_HTML||'dist/bellweather.html','utf8')
const order=['mail','photos','pipes','music','train','light','drawers','film','final','register','dial',...J.ids]
const spots={mail:'Postbox',photos:'Family album',pipes:'Sink',music:'Music box',train:'Railway',light:'Mirror',drawers:'Desk',film:'Projector',final:'Model town',register:'Tower bells',dial:'Tower clock',...J.names}
const at={mail:0,photos:1,pipes:3,music:5,train:2,light:4,drawers:4,film:6,final:7,register:8,dial:8,...J.locations}
const sizes={laptop:{viewport:{width:1440,height:900}},phone:{viewport:{width:390,height:844},isMobile:true,hasTouch:true}}
const only=process.argv.slice(2),wanted=only.length?only:order
mkdirSync('screenshots',{recursive:true})
const browser=await chromium.launch({executablePath:process.env.CHROME_BIN,args:['--enable-unsafe-swiftshader']})

async function open(options,room,before){
  const done={enter:true};for(const k of before)done[k]=true
  const state={room,done,notes:{},pieces:{},items:room<FIRST?['Reel','Bulb','Belt','Prism','Winder']:[],started:true,turned:true,physical:true,v8:true,linked:true,
    fitted:{Winder:true,Prism:true,Reel:true,Bulb:true,Belt:true},wound:1,valves:[0,0],dusk:room>=FIRST,seen:Object.fromEntries(J.rooms.map((_,i)=>[i+FIRST,true]))}
  const page=await browser.newPage({...options,reducedMotion:'reduce'})
  page.on('pageerror',e=>{console.error('Room '+room+': '+e.message);process.exit(1)})
  await page.route('https://games.invalid/**',r=>r.fulfill({contentType:'text/html',body:html}))
  await page.addInitScript(([s,eyes])=>{window.__BW_TEST__=true;localStorage.setItem('bellweather-1',s);localStorage.setItem('quiet','yes');localStorage.setItem('eyes',eyes)},[JSON.stringify(state),process.env.EYES==='1'?'yes':'no'])
  await page.goto('https://games.invalid/bellweather.html')
  const idle=async()=>{for(let i=0;i<100&&!await page.evaluate(()=>window.bellweather?.idle());i++)await page.waitForTimeout(100)}
  await idle()
  return {page,idle}
}
const hush=page=>page.evaluate(()=>{const m=document.querySelector('#message');if(m)m.hidden=true})
async function picture(size,options,id){
  if(id.startsWith('room:')){
    const room=Number(id.slice(5)),ahead=J.rooms.slice(room-FIRST+1).find(r=>r.needs)?.needs
    const {page,idle}=await open(options,room,order.slice(0,ahead?order.indexOf(ahead):order.length))
    for(let turn=0;turn<4;turn++){
      await hush(page);await page.screenshot({path:`screenshots/${size}-room${room}-${turn}.png`})
      await page.keyboard.press('e');await page.waitForTimeout(150);await idle()
    }
    await page.close();return
  }
  const {page,idle}=await open(options,at[id],order.slice(0,order.indexOf(id)))
  // The marks are hidden until asked for, but the keyboard always reaches them.
  await page.getByRole('button',{name:spots[id],exact:true}).focus();await page.keyboard.press('Enter');await idle();await page.waitForTimeout(300)
  await hush(page);await page.screenshot({path:`screenshots/${size}-${id}.png`})
  await page.close()
}
// Three at a time keeps a laptop busy without swamping it.
const jobs=Object.entries(sizes).flatMap(([size,options])=>wanted.map(id=>[size,options,id]))
await Promise.all(Array.from({length:Number(process.env.WORKERS)||3},async()=>{for(let job;job=jobs.shift();)await picture(...job)}))
await browser.close()
