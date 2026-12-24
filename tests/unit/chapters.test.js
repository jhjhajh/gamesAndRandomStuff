// The chapters are laid on top of each other and on top of the house (chapters.js, game.js),
// so two things with the same name would leave only one of them, without a word.
import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {parse} from 'espree'
import {J,modules} from '../../games/bellweather/chapters.js'

const twice=list=>[...new Set(list.filter((k,i)=>list.indexOf(k)<i))]
const tables=Object.keys(J).filter(k=>J[k]&&J[k].constructor===Object)

test('no two chapters use the same name for a thing',()=>{
  assert(tables.includes('clues')&&tables.includes('games'))
  for(const table of tables)assert.deepEqual(twice(modules.flatMap(m=>Object.keys(m[table]||{}))),[],table)
  assert.deepEqual(twice(J.ids),[]);assert.deepEqual(twice(J.rooms.map(r=>r.name)),[])
})

test('no chapter takes a name from the house',()=>{
  const source=readFileSync(new URL('../../games/bellweather/game.js',import.meta.url),'utf8'),all=[]
  const walk=node=>{if(!node||typeof node!=='object')return;if(node.type)all.push(node);Object.values(node).forEach(walk)}
  walk(parse(source,{ecmaVersion:'latest',sourceType:'module'}))
  const keys=o=>o.properties.filter(p=>p.key&&!p.computed).map(p=>String(p.key.name??p.key.value))
  const table=node=>node?.object?.name==='J'?node.property.name:'',laid=[]
  // {...J.clues, address: …} in one place, Object.assign(motifs, J.motifs) in another.
  for(const n of all){
    if(n.type==='ObjectExpression')for(const p of n.properties)if(p.type==='SpreadElement'&&table(p.argument))laid.push([table(p.argument),keys(n)])
    if(n.type==='CallExpression'&&n.callee.property?.name==='assign'&&table(n.arguments[1])){
      const own=all.find(d=>d.type==='VariableDeclarator'&&d.id.name===n.arguments[0].name&&d.init?.type==='ObjectExpression')
      laid.push([table(n.arguments[1]),keys(own.init)])
    }
  }
  for(const k of ['clues','games','names','motifs','foundAt'])assert(laid.some(([t])=>t===k),k)
  for(const [t,own] of laid)assert.deepEqual(own.filter(k=>k in J[t]),[],t)
})
