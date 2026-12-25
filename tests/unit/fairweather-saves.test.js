import test from 'node:test'
import assert from 'node:assert/strict'
import {known} from '../../games/fairweather/saves.js'

// All the second game asks of the first is whether it has been played to its end.
const box=text=>({getItem:key=>key==='bellweather-1'?text:null})
test('the first game counts as known once its last page is solved, and in no other case',()=>{
 assert.equal(known(box('{"done":{"calendar":true}}')),true)
 for(const text of [null,'','null','7','{"done":','{"done":{"mail":true}}','{"room":3}'])assert.equal(known(box(text)),false,String(text))
 // A browser that blocks its storage has none to ask.
 assert.equal(known(undefined),false)
})
