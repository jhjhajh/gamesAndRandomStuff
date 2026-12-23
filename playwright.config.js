import {defineConfig} from '@playwright/test'
// Chromium, unless BROWSER asks for the engine of Safari (webkit) or of Firefox (firefox).
const browserName=process.env.BROWSER||'chromium',launch=arg=>browserName==='chromium'?{executablePath:process.env.CHROME_BIN,args:[arg]}:{}
// With full motion the scenes play at their own pace, the tests hold every longer pause for four times as long,
// and a machine without a graphics card takes about a second to draw the square at night, once for every step.
export const patience=process.env.MOTION?3:1
export default defineConfig({
  testDir:'tests',testMatch:'**/*.spec.js',timeout:process.env.MOTION?1800000:900000,expect:{timeout:15000*patience},workers:2,
  // Online a job is cut off after 40 minutes. Stopping a little earlier leaves time to write the report.
  globalTimeout:process.env.CI?36*60000:0,
  reporter:[['list'],['html',{open:'never'}]],
  use:{browserName,reducedMotion:process.env.MOTION?'no-preference':'reduce',
    actionTimeout:15000*patience, navigationTimeout:45000,
    baseURL:'https://games.invalid/bellweather.html',
    screenshot:'only-on-failure',trace:{mode:'retain-on-failure',screenshots:false},
    launchOptions:launch(process.env.SOFTWARE?'--disable-webgl':'--enable-unsafe-swiftshader'),
    proxy:process.env.TEST_PROXY?{server:process.env.TEST_PROXY}:undefined
  },
  projects:[
    {name:'laptop',testIgnore:'**/visual.spec.js',use:{viewport:{width:1440,height:900}}},
    {name:'phone',testIgnore:'**/visual.spec.js',use:{viewport:{width:390,height:844},isMobile:browserName!=='firefox',hasTouch:true,deviceScaleFactor:2}},
    // Pixel snapshots use the software renderer, which draws the same frame every run.
    // Baselines come from this repo's Linux container; on CI (another Chromium build)
    // they only run when asked with VISUAL=1, in a step that may not fail the build.
    ...(process.env.CI&&!process.env.VISUAL?[]:[{name:'visual',testMatch:'**/visual.spec.js',use:{viewport:{width:1280,height:800},launchOptions:launch('--disable-webgl')}}])
  ]
})
