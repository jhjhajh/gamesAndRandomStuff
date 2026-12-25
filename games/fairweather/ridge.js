// The windy ridge and the Needle. A stub: the rooms and the puzzles are there, and nothing stands in them yet.
import {signal,reply,lee,needle,bunting} from './ridge-rules.js'
const rules={signal,reply,lee,needle,bunting}
export const ids=['signal','reply','lee','needle','bunting']
export const after={signal:['fine'],reply:['signal'],lee:['reply'],needle:['lee'],bunting:['needle']}
export const rooms=[{name:'The windy ridge',needs:'fine'},{name:'The Needle',needs:'fine'}],roads=[]
export const locations={signal:6,reply:6,lee:6,needle:7,bunting:6}
export const quests={signal:'Learn what the flags say',reply:'Answer Bruno',lee:'Shelter seven candles',needle:'Fetch the kite from the Needle',bunting:'Get the bunting to the table'}
export const games={signal:['Flags','',null,null,null,''],reply:['Say it back','',null,null,null,''],lee:['A quiet minute','',null,null,null,''],needle:['Thursday’s kite','',null,null,null,''],bunting:['Bunting','',null,null,null,'']}
export const fresh=Object.fromEntries(ids.map(id=>[id,()=>rules[id].start()]))
export const build=()=>({spots:[],targets:{},machines:{},gates:[],operate:(id,i,a,api)=>rules[id].tap(a,i,api),paint(){}})
