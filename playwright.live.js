import config from './playwright.config.js'
import {readFileSync} from 'node:fs'
const game=JSON.parse(readFileSync('games.json')).find(g=>g.slug==='bellweather')
export default {...config,use:{...config.use,baseURL:game.url}}
