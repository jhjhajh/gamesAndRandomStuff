// Placeholder for Chapter V. Replaced when the chapter is built.
const A=15,B=16
export const ids=['buoys', 'ropes', 'stars', 'shadow']
export const rooms=[{name:'The harbour',part:'Chapter V',open:true,angle:.5,shown:'oven',needs:'oven'},{name:'The light',part:'Chapter V',open:true,angle:.5,shown:'ropes',needs:'ropes'}]
export const chapters=[{name:'Chapter V',title:'Low Water',list:ids}]
const each=f=>Object.fromEntries(ids.map((k,i)=>[k,f(k,i)]))
export const quests=each(k=>k),games=each(k=>[k,k,null,null,null,k]),tips=each(k=>[k,k,k]),links=each(()=>[]),prizes=each(k=>[k,k]),locations=each((k,i)=>i<2?A:B),objectives=each(k=>k),names=each(k=>k)
export function build({cliff,zones}){for(const z of zones)cliff(z);return {spots:[],targets:{},machines:{},gates:[],operate:()=>false,paint(){}}}
