// The meadow with the gate, and the two rooms in the Weather House. A stub: the rooms and the puzzles are there, and nothing stands in them yet.
import {gate,wheel,week,both} from './house-rules.js'
const rules={gate,wheel,week,both}
export const ids=['gate','wheel','week','both']
export const after={gate:['fine'],wheel:['gate'],week:['wheel','bells','star','needle','wax'],both:['week','pumpkin','bench','bunting','van']}
export const rooms=[{name:'The meadow',needs:'fine',exits:[10]},{name:'The wheel room',needs:'gate',exits:[9,11]},{name:'The forecast office',needs:'wheel',exits:[10]}],roads=[]
export const locations={gate:9,wheel:10,week:11,both:11}
export const quests={gate:'Open the gate',wheel:'Make the house turn',week:'Write the forecast for a week',both:'Send them both out'}
export const games={gate:['Four days','',null,null,null,''],wheel:['Four buckets','',null,null,null,''],week:['The forecast','',null,null,null,''],both:['Both','',null,null,null,'']}
export const fresh=Object.fromEntries(ids.map(id=>[id,()=>rules[id].start()]))
export const build=()=>({spots:[],targets:{},machines:{},gates:[],operate:(id,i,a,api)=>rules[id].tap(a,i,api),paint(){}})
