import config,{only} from './playwright.config.js'
import {readFileSync} from 'node:fs'
// The way everybody gets it from the website: the game that GAME names, or the first one.
const slug=process.env.GAME||'bellweather',{url}=JSON.parse(readFileSync('games.json')).find(g=>g.slug===slug)
export default {...config,projects:config.projects.map(p=>p.name==='visual'?p:{...p,...only(slug)}),use:{...config.use,baseURL:url}}
