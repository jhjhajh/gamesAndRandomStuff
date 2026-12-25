// Every chapter after the clock tower, in play order. A chapter is one file that
// exports its words, its rooms and a build() that draws them. docs/chapters.md
// describes each field. game.js reads the merged tables in J and never names a chapter.
import * as journey from './journey.js'
import * as friday from './friday.js'
import * as saturday from './saturday.js'
import * as spareday from './spareday.js'

export const FIRST=9                          // rooms 0 to 8 belong to game.js
export const modules=[journey,friday,saturday,spareday]
const words=['clues','stories','games','tips','links','related','objectives','quests','lookFor','locations','foundAt','useful','solves','prizes','names','motifs','scenes','fresh','whys','waits','recalls','legible','early']
const owner=id=>modules.findIndex(m=>m.ids.includes(id))
export const J={
 ...Object.fromEntries(words.map(k=>[k,Object.assign({},...modules.map(m=>m[k]))])),
 ids:modules.flatMap(m=>m.ids),
 said:modules.flatMap(m=>m.said||[]),
 rooms:modules.flatMap((m,module)=>m.rooms.map(r=>({...r,module}))),
 chapters:modules.flatMap(m=>m.chapters),
 roads:modules.flatMap(m=>m.roads),
 owner,
 sky:D=>modules.map(m=>m.sky?.(D)).findLast(Boolean),
 evidence:id=>modules[owner(id)]?.evidence?.(id)||''
}
