// Placeholder for Chapter VI. Replaced when the chapter is built.
const A=17,B=18
export const ids=['drum', 'keys', 'lanterns', 'calendar']
export const rooms=[{name:'The clockworks',part:'Chapter VI',open:true,angle:.5,shown:'shadow',needs:'shadow'},{name:'The square',part:'Chapter VI',open:true,angle:.5,shown:'keys',needs:'keys'}]
export const chapters=[{name:'Chapter VI',title:'The Spare Day',list:ids}]
const each=f=>Object.fromEntries(ids.map((k,i)=>[k,f(k,i)]))
export const quests=each(k=>k),games=each(k=>[k,k,null,null,null,k]),tips=each(k=>[k,k,k]),links=each(()=>[]),prizes=each(k=>[k,k]),locations=each((k,i)=>i<2?A:B),objectives=each(k=>k),names=each(k=>k)
export function build({cliff,zones}){for(const z of zones)cliff(z);return {spots:[],targets:{},machines:{},gates:[],operate:()=>false,paint(){}}}
