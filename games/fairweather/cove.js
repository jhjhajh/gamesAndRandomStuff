// The sunny cove. A stub: the rooms and the puzzles are there, and nothing stands in them yet.
import {shade,evening,wax,van} from './cove-rules.js'
const rules={shade,evening,wax,van}
export const ids=['shade','evening','wax','van']
export const after={shade:['fine'],evening:['shade'],wax:['evening'],van:['wax']}
export const rooms=[{name:'The sunny cove',needs:'fine'}],roads=[]
export const locations={shade:8,evening:8,wax:8,van:8}
export const quests={shade:'Give every towel its shade',evening:'Make it evening in the cove',wax:'Read the honeycomb',van:'Get the van to the table'}
export const games={shade:['Eleven towels','',null,null,null,''],evening:['Closing time','',null,null,null,''],wax:['What the bees wrote','',null,null,null,''],van:['The van','',null,null,null,'']}
export const fresh=Object.fromEntries(ids.map(id=>[id,()=>rules[id].start()]))
export const build=()=>({spots:[],targets:{},machines:{},gates:[],operate:(id,i,a,api)=>rules[id].tap(a,i,api),paint(){}})
