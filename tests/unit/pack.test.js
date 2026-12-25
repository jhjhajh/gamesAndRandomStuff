import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {decompress,compress} from 'lzma1'
import {squeeze,expand,write,read} from '../../scripts/pack.mjs'

const there=bytes=>expand(squeeze(bytes),bytes.length)
let seed=1;const chance=n=>(seed=seed*48271%2147483647)%n
const samples={
  'one letter':Buffer.from('a'),
  'a word':Buffer.from('Thursday'),
  'the same letter over and over':Buffer.alloc(70000,'x'),
  'noise':Buffer.from(Array.from({length:20000},()=>chance(256))),
  'the code of a chapter':readFileSync(new URL('../../games/bellweather/friday.js',import.meta.url)),
  'a font':readFileSync(new URL('../../games/bellweather/fraunces.woff2',import.meta.url)),
  // Something that comes back only after a long while needs the far distances.
  'an echo from far away':Buffer.concat([Buffer.from('Lunch is at one. Bring the bird.'),Buffer.from(Array.from({length:300000},()=>97+chance(4))),Buffer.from('Lunch is at one. Bring the bird.')])
}
for(const [name,bytes] of Object.entries(samples))test('what is packed comes out again: '+name,()=>{
  assert.ok(bytes.equals(there(bytes)))
  assert.ok(bytes.equals(decompress(compress(bytes,{preset:9,lc:4,lp:0,pb:0}))))
  const text=write(bytes)
  assert.ok(bytes.equals(read(text,bytes.length)))
  assert.doesNotMatch(text,/['<\\]|[^\x21-\x7e]/,'the text can stand between two quotes in a page')
  assert.ok(text.length<=Math.ceil(bytes.length*8/13)*2)
})
