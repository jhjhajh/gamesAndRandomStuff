import {J} from '../games/bellweather/chapters.js'
import * as first from '../games/bellweather/puzzles.js'
import * as friday from '../games/bellweather/friday-rules.js'
import * as saturday from '../games/bellweather/saturday-rules.js'
import * as spareday from '../games/bellweather/spareday-rules.js'

// Every puzzle after the front door: its name, its room, and what to tap to solve it.
export const solutions=Object.assign({},...[first,friday,saturday,spareday].map(m=>m.solutions))
const S=solutions,tiles=list=>list.map(n=>'tile'+n)
export const puzzles={
  photos:['Family album',1,tiles(S.photos)],pipes:['Sink',3,[...S.pipeTurns.flatMap((n,i)=>Array(n).fill('tile'+i)),...S.valves.map(n=>'tile'+(15+n))]],
  music:['Music box',5,['Winder','tile5',...tiles(S.music)]],train:['Railway',2,tiles(S.train)],
  light:['Mirror',4,['Prism',...tiles(S.light)]],drawers:['Desk',4,tiles(S.drawers)],
  film:['Projector',6,['Reel','Bulb','Belt','tile7',...tiles(S.film),'tile6']],final:['Model town',7,tiles([...S.dusk,...S.dawn])],
  register:['Tower bells',8,tiles(S.register)],dial:['Tower clock',8,tiles(S.dial)],
  ...Object.fromEntries(J.ids.map(id=>[id,[J.names[id],J.locations[id],tiles(S[id])]]))
}
// The order the story tells them in.
export const story=['mail','enter',...Object.keys(puzzles)]
