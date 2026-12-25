// The rain garden and the greenhouse. A stub: the rooms and the puzzles are there, and nothing stands in them yet.
import {choir,boards,bells,pumpkin} from './garden-rules.js'
const rules={choir,boards,bells,pumpkin}
export const ids=['choir','boards','bells','pumpkin']
export const after={choir:['fine'],boards:['choir'],bells:['boards'],pumpkin:['bells']}
export const rooms=[{name:'The rain garden',needs:'fine',exits:[3]},{name:'The greenhouse',needs:'fine',exits:[2]}],roads=[]
export const locations={choir:2,boards:2,bells:3,pumpkin:2}
export const quests={choir:'Give the frogs their song back',boards:'Find the other half of the word',bells:'Get the sunflowers to look up',pumpkin:'Get the pumpkin to the table'}
export const games={choir:['The frog choir','',null,null,null,''],boards:['Half a word','',null,null,null,''],bells:['Heads in the sun','',null,null,null,''],pumpkin:['The pumpkin','',null,null,null,'']}
export const fresh=Object.fromEntries(ids.map(id=>[id,()=>rules[id].start()]))
export const build=()=>({spots:[],targets:{},machines:{},gates:[],operate:(id,i,a,api)=>rules[id].tap(a,i,api),paint(){}})
