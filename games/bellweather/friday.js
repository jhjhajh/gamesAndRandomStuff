// Placeholder for Chapter IV. Replaced when the chapter is built.
const A=13,B=14
export const ids=['sorting', 'stamps', 'gears', 'oven']
export const rooms=[{name:'Post office',part:'Chapter IV',open:true,angle:.5,shown:'name',needs:'name'},{name:'The mill',part:'Chapter IV',open:true,angle:.5,shown:'stamps',needs:'stamps'}]
export const chapters=[{name:'Chapter IV',title:'Friday’s Post',list:ids}]
const each=f=>Object.fromEntries(ids.map((k,i)=>[k,f(k,i)]))
export const quests=each(k=>k),games=each(k=>[k,k,null,null,null,k]),tips=each(k=>[k,k,k]),links=each(()=>[]),prizes=each(k=>[k,k]),locations=each((k,i)=>i<2?A:B),objectives=each(k=>k),names=each(k=>k)
export function build({cliff,zones}){for(const z of zones)cliff(z);return {spots:[],targets:{},machines:{},gates:[],operate:()=>false,paint(){}}}
