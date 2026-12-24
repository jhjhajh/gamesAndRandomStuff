// Mica's lost post: the houses are the puzzle, so an address has to describe one of them and no other.
import test from 'node:test'
import assert from 'node:assert/strict'
import {homes} from '../../games/bellweather/town.js'
import {tints as C} from '../../games/bellweather/kit.js'
import {letters,knocks,counts,heard} from '../../games/bellweather/post.js'

const pink=0xe2ab93,blue=0x4a7aa0,green=0x7fb3ab,clay=0xd07a58,yellow=[0xdda550,0xe3a13f]
const looks=[
  o=>o.wall===pink&&o.n===2&&o.shut===C.navy,
  o=>o.wall===blue,
  o=>o.shut===C.red,
  o=>o.wall===clay&&o.tiles==='blue',
  o=>o.wall===green&&o.w<4&&o.tiles==='brown',
  o=>yellow.includes(o.wall)&&o.door===C.navy
]
const days=[{},{name:1},{name:1,ropes:1}]

test('each address describes one house and no other',()=>{
  assert.equal(looks.length,letters.length)
  looks.forEach((fits,i)=>assert.deepEqual(homes.flatMap(([,,,o],h)=>fits(o)?[h]:[]),[letters[i][0]],letters[i][1]))
})

test('every door has something to say on every day, and in the voice of the town',()=>{
  assert.equal(knocks.length,homes.length)
  const said=[...counts]
  for(const D of days){
    for(const k of knocks)said.push(heard(D,k))
    for(const [,front,...answers] of letters){assert.equal(answers.length,2);said.push(front,...answers.map(a=>typeof a==='function'?a(D):a))}
  }
  for(const line of said){
    assert.match(line||'',/\S/);assert.doesNotMatch(line,/—|"|'|\.\.\.|…|  /,line);assert(line.length<150,line)
    assert.equal((line.match(/“/g)||[]).length,(line.match(/”/g)||[]).length,line)
  }
})
