import {defineConfig} from '@playwright/test'
// Chromium, unless BROWSER asks for the engine of Safari (webkit) or of Firefox (firefox).
const browserName=process.env.BROWSER||'chromium',launch=arg=>browserName==='chromium'?{executablePath:process.env.CHROME_BIN,args:[arg]}:{}
// With full motion the scenes play at their own pace, the tests hold every longer pause for four times as long,
// and a machine without a graphics card takes about a second to draw the square at night, once for every step.
export const patience=process.env.MOTION?3:1
// Both games, or the one that GAME names. The second one has a folder of its own.
const second='**/fairweather/*.spec.js'
export const only=game=>({bellweather:{testIgnore:['**/visual.spec.js',second]},fairweather:{testMatch:second}})[game]||{testIgnore:'**/visual.spec.js'}
const tests=only(process.env.GAME)
export default defineConfig({
  testDir:'tests',testMatch:'**/*.spec.js',timeout:process.env.MOTION?1800000:900000,expect:{timeout:15000*patience},workers:2,
  // Online a job is cut off after an hour. Stopping a little earlier leaves time to write the report.
  globalTimeout:process.env.CI?54*60000:0,
  // Online the tests are dealt out one by one instead of file by file, so all parts take about as long.
  fullyParallel:!!process.env.CI,
  reporter:[['list'],['html',{open:'never'}]],
  use:{browserName,reducedMotion:process.env.MOTION?'no-preference':'reduce',
    // Some tests switch to full motion by themselves, and then a click can wait for several slow pictures.
    actionTimeout:45000, navigationTimeout:45000,
    baseURL:'https://games.invalid/bellweather.html',
    screenshot:'only-on-failure',trace:{mode:'retain-on-failure',screenshots:false},
    launchOptions:launch('--enable-unsafe-swiftshader'),
    proxy:process.env.TEST_PROXY?{server:process.env.TEST_PROXY}:undefined
  },
  projects:[
    {name:'laptop',...tests,use:{viewport:{width:1440,height:900}}},
    {name:'phone',...tests,use:{viewport:{width:390,height:844},isMobile:browserName!=='firefox',hasTouch:true,deviceScaleFactor:2}},
    // Baselines come from this repo's Linux container; on CI (another Chromium build)
    // they only run when asked with VISUAL=1, in a step that may not fail the build.
    ...(process.env.CI&&!process.env.VISUAL?[]:[{name:'visual',testMatch:'**/visual.spec.js',use:{viewport:{width:960,height:600}}}])
  ]
})
