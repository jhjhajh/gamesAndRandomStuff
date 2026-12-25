// The tables of Fairweather that the engine reads: whatever is named in one of them is known to the others.
import test from 'node:test'
import assert from 'node:assert/strict'
import {J} from '../../games/fairweather/places.js'

const papers=[...Object.keys(J.clues),...Object.keys(J.stories)],known=[...J.ids,...papers]

test('every puzzle, clue, page and prize has a picture of its own',()=>{
  assert.deepEqual([...new Set([...known,...Object.keys(J.prizes)])].filter(id=>!J.motifs[id]),[])
  for(const [id,line] of Object.entries(J.motifs))assert.match(line,/^M[\dA-Za-z .,-]+$/,id)
})

test('every puzzle has a place, a task and three hints',()=>{
  for(const id of J.ids){
    assert.ok(J.games[id],id+' has a paper');assert.ok(J.quests[id],id+' has a line for the notebook');assert.ok(J.rooms[J.locations[id]],id+' is somewhere')
    assert.equal(J.tips[id].length,3,id+' has three hints')
    for(const p of J.after[id]||[])assert.ok(J.ids.includes(p),id+' comes after '+p)
    for(const clue of J.links[id]||[])assert.ok(papers.includes(clue),id+' is about '+clue)
  }
})

test('every paper lies somewhere',()=>{
  // What somebody says, or what a telescope shows, depends on how things stand and is no paper.
  for(const id of papers)if(typeof (J.clues[id]||J.stories[id])[1]==='string'||Object.values(J.links).flat().includes(id))assert.ok(J.rooms[J.foundAt[id]],id+' lies somewhere')
})

test('a puzzle that goes on at the table says what is left to do there',()=>{
  // While the van or the flags are still where they came from nothing is different.
  assert.equal(J.later.van([0,1,0])?.[0]===9,false);assert.equal(J.later.bunting([0,0,0])?.[0]===9,false)
  for(const [id,p] of [['van',[1,1,1]],['bunting',[0,1,1]]]){
    const [room,task,card,tips]=J.later[id](p);assert.equal(room,9);assert.notEqual(task,J.quests[id]);assert.ok(card.length>20);assert.equal(tips.length,3)
  }
})

test('a page of the story is no longer than what fits beside a picture',()=>{
  const words=t=>t.replace(/<[^>]*>/g,' ').split(/\s+/).filter(Boolean).length
  for(const [title,body] of Object.values(J.scenes).flat())if(typeof body==='string')assert.ok(words(body)<=75,title+' has '+words(body)+' words')
})
