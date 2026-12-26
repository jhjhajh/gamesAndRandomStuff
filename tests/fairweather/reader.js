import {expect,driver} from './helpers.js'
import {J} from '../../games/fairweather/places.js'
import * as station from '../../games/fairweather/station-rules.js'
import * as garden from '../../games/fairweather/garden-rules.js'
import * as hill from '../../games/fairweather/hill-rules.js'
import * as ridge from '../../games/fairweather/ridge-rules.js'
import * as cove from '../../games/fairweather/cove-rules.js'
import * as house from '../../games/fairweather/house-rules.js'
export const rules={...station,...garden,...hill,...ridge,...cove,...house}
export {J}

// Plays puzzles one after the other the way a player gets to them: into the place, up to the thing, and then every move by tap or by jar.
// It turns every page that comes up on the way and keeps their titles.
export function reader(page,info){
  const g=driver(page,info),next=page.locator('dialog[open] button').first(),titles=[]
  const pages=async()=>{
    for(let n=0;n<14;n++){
      await g.idle();if(!await next.isVisible())return
      titles.push(await page.locator('dialog[open] h2').first().innerText());await g.click(next)
    }
    throw new Error('the pages do not end: '+titles.slice(-6).join(', '))
  }
  const solve=async id=>{
    await pages();const room=J.locations[id]
    if((await g.where()).room!==room){await g.go(room);await pages()}
    if(!J.afield.has(id)){await g.look(J.names[id]);await pages();expect((await g.where()).view,id+' opens').toBe(id)}
    const diary=await g.play(id,rules[id].steps)
    await expect.poll(async()=>!!(await g.save()).done[id],{message:id+' is solved by '+diary}).toBe(true)
    await pages()
  }
  return {g,pages,solve,titles}
}
