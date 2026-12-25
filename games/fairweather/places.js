// The areas of the valley in their order. An area is one file that exports its words, its rooms and a build() that draws them.
// docs/chapters.md and docs/fairweather-build.md describe each field. game.js reads the merged tables in J and never names an area.
import * as station from './station.js'
import * as garden from './garden.js'
import * as hill from './hill.js'
import * as ridge from './ridge.js'
import * as cove from './cove.js'
import * as house from './house.js'
import {motifs} from './motifs.js'

export const modules=[station,garden,hill,ridge,cove,house]
const words=['clues','stories','games','tips','links','quests','locations','foundAt','solves','prizes','names','scenes','fresh','whys','waits','recalls','legible','early','after','takes','pours','remarks','strays','later']
// Two of the small clouds belong to no area: one lies under the footbridge, and one is in Mica's bag until all the others are home.
const own={strays:{bridge:['The footbridge',0,'It thinks the river is back.'],bag:['Mica’s bag','tap','“I thought it was a parcel,” says Mica.']},names:{bridge:'Small cloud',bag:'Small cloud'}}
const all=k=>modules.flatMap(m=>m[k]||[]),owner=id=>modules.findIndex(m=>m.ids.includes(id))
export const J={
 ...Object.fromEntries(words.map(k=>[k,Object.assign({},...modules.map(m=>m[k]),own[k])])),
 motifs,ids:all('ids'),said:all('said'),roads:all('roads'),afield:new Set(all('afield')),distant:new Set(all('distant')),
 // Rooms are numbered in the order in which the areas list them.
 rooms:modules.flatMap((m,module)=>m.rooms.map(r=>({...r,module}))),
 // Which puzzles give Pip the jars and the umbrella, and from which one on the umbrella is somebody else's, because Pip's own is needed in the house.
 gifts:{...station.gifts,lent:'both'},opening:station.opening,
 owner,evidence:id=>modules[owner(id)]?.evidence?.(id)||''
}
