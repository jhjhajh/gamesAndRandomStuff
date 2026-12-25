// The snow hill and the tea hut. A stub: the rooms and the puzzles are there, and nothing stands in them yet.
import {tracks,guest,star,bench} from './hill-rules.js'
const rules={tracks,guest,star,bench}
export const ids=['tracks','guest','star','bench']
export const after={tracks:['fine'],guest:['tracks'],star:['guest'],bench:['star']}
export const rooms=[{name:'The snow hill',needs:'fine',exits:[5]},{name:'The tea hut',needs:'fine',exits:[4]}],roads=[]
export const locations={tracks:4,guest:4,star:5,bench:4}
export const quests={tracks:'Find out who has the key',guest:'Build Bruno a guest',star:'Cut the star that hung there',bench:'Find the bench under the snow'}
export const games={tracks:['Three nights of snow','',null,null,null,''],guest:['Somebody for tea','',null,null,null,''],star:['The star in the window','',null,null,null,''],bench:['The bench','',null,null,null,'']}
export const fresh=Object.fromEntries(ids.map(id=>[id,()=>rules[id].start()]))
export const build=()=>({spots:[],targets:{},machines:{},gates:[],operate:(id,i,a,api)=>rules[id].tap(a,i,api),paint(){}})
