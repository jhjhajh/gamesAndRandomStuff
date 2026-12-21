// Visual review: open every puzzle at laptop and phone size and save a picture.
// npm run build && npm run shots  →  screenshots/<size>-<puzzle>.png
import {chromium} from '@playwright/test'
import {readFileSync,mkdirSync} from 'node:fs'

const html=readFileSync(process.env.GAME_HTML||'dist/bellweather.html','utf8')
const order=['mail','photos','pipes','music','train','light','drawers','film','final','register','dial']
const spots={mail:'Postbox',photos:'Family album',pipes:'Sink',music:'Music box',train:'Railway',light:'Mirror',drawers:'Desk',film:'Projector',final:'Model town',register:'Tower bells',dial:'Tower clock'}
const rooms={mail:0,photos:1,pipes:3,music:5,train:2,light:4,drawers:4,film:6,final:7,register:8,dial:8}
const sizes={laptop:{viewport:{width:1440,height:900}},phone:{viewport:{width:390,height:844},isMobile:true,hasTouch:true}}
const only=process.argv.slice(2)
mkdirSync('screenshots',{recursive:true})
const browser=await chromium.launch({executablePath:process.env.CHROME_BIN,args:['--enable-unsafe-swiftshader']})
for(const [size,options] of Object.entries(sizes)){
  for(const id of order){
    if(only.length&&!only.includes(id))continue
    const done={enter:true};for(const k of order.slice(0,order.indexOf(id)))done[k]=true
    const state={room:rooms[id],done,notes:{},pieces:{},items:['Reel','Bulb','Belt','Prism','Winder'],started:true,turned:true,physical:true,v8:true,linked:true,
      fitted:{Winder:true,Prism:true,Reel:true,Bulb:true,Belt:true},wound:1,valves:[0,0],dusk:false}
    const page=await browser.newPage({...options,reducedMotion:'reduce'})
    page.on('pageerror',e=>console.error(id,size,e.message))
    await page.route('https://games.invalid/**',r=>r.fulfill({contentType:'text/html',body:html}))
    await page.addInitScript(s=>{window.__BW_TEST__=true;localStorage.setItem('bellweather-1',s);localStorage.setItem('quiet','yes')},JSON.stringify(state))
    await page.goto('https://games.invalid/bellweather.html')
    const idle=async()=>{for(let i=0;i<100&&!await page.evaluate(()=>window.bellweather?.idle());i++)await page.waitForTimeout(100)}
    await idle()
    await page.getByRole('button',{name:spots[id],exact:true}).click();await idle()
    await page.locator('#action').click();await idle();await page.waitForTimeout(300)
    await page.evaluate(()=>{const m=document.querySelector('#message');if(m)m.hidden=true})
    await page.screenshot({path:`screenshots/${size}-${order.indexOf(id)}-${id}.png`})
    await page.close()
  }
}
await browser.close()
