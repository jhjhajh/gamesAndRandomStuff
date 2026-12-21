import {defineConfig} from '@playwright/test'
export default defineConfig({
  testDir:'tests',testMatch:'**/*.spec.js',timeout:900000,expect:{timeout:15000},workers:2,
  reporter:[['list'],['html',{open:'never'}]],
  use:{reducedMotion:process.env.MOTION?'no-preference':'reduce',
    actionTimeout:15000, navigationTimeout:45000,
    baseURL:'https://games.invalid/bellweather.html',
    screenshot:'only-on-failure',trace:{mode:'retain-on-failure',screenshots:false},
    launchOptions:{executablePath:process.env.CHROME_BIN,args:[process.env.SOFTWARE?'--disable-webgl':'--enable-unsafe-swiftshader']},
    proxy:process.env.TEST_PROXY?{server:process.env.TEST_PROXY}:undefined
  },
  projects:[
    {name:'laptop',testIgnore:'**/visual.spec.js',use:{viewport:{width:1440,height:900}}},
    {name:'phone',testIgnore:'**/visual.spec.js',use:{viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:2}},
    // Pixel snapshots use the software renderer, which draws the same frame every run.
    // Baselines come from this repo's Linux container; on CI (another Chromium build)
    // they only run when asked with VISUAL=1, in a step that may not fail the build.
    ...(process.env.CI&&!process.env.VISUAL?[]:[{name:'visual',testMatch:'**/visual.spec.js',use:{viewport:{width:1280,height:800},launchOptions:{executablePath:process.env.CHROME_BIN,args:['--disable-webgl']}}}])
  ]
})
