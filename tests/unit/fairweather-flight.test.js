import test from 'node:test'
import assert from 'node:assert/strict'
import {flight,clear} from '../../games/fairweather/flight.js'
import {FAR,LIFT,slates,spots} from '../../games/fairweather/valley.js'

const column=(x,z,low,top,on=true)=>({x,z,r:1.6,low,top,on})

test('one glides as far as the height lasts, and no farther',()=>{
 assert.deepEqual(flight([0,10,0],[20,5,0]),[[20,5,0]])
 assert.equal(flight([0,10,0],[20,7,0]),null)
 assert.deepEqual(flight([0,10,0],[5*FAR,5,0]),[[5*FAR,5,0]])
 assert.equal(flight([0,10,0],[5*FAR+.1,5,0]),null)
 // Straight down is always possible, up never is.
 assert.deepEqual(flight([0,10,0],[0,0,0]),[[0,0,0]])
 assert.equal(flight([0,10,0],[0,10.1,0]),null)
})

test('nothing may stand in the way',()=>{
 // A wall across the way, 8 high at x 10. Whoever starts higher gets over it.
 const free=(x,y)=>Math.abs(x-10)>.4||y>8
 assert.equal(flight([0,9,0],[20,0,0],[],{free}),null)
 assert.deepEqual(flight([0,10.2,0],[20,0,0],[],{free}),[[20,0,0]])
 // The edge one stands on is not in the way.
 assert.equal(clear([0,5,0],[9,0,0],x=>x>.5),true)
 assert.equal(clear([0,5,0],[9,0,0],x=>x>.7),false)
})

test('warm air carries an umbrella on',()=>{
 const l=column(12,0,2,20)
 assert.equal(flight([0,6,0],[40,6,0]),null)
 assert.deepEqual(flight([0,6,0],[40,6,0],[l]),[[12,20,0],[40,6,0]])
 // Not when it has cooled down, not when one comes in too low, and not up to more than its top.
 assert.equal(flight([0,6,0],[40,6,0],[{...l,on:false}]),null)
 assert.equal(flight([0,3.8,0],[40,6,0],[l]),null)
 assert.equal(flight([0,6,0],[90,6,0],[l]),null)
 // Several columns in a row, and of two ways the shorter one.
 const m=column(60,0,2,20),far=column(30,40,2,20)
 assert.deepEqual(flight([0,6,0],[110,10,0],[far,m,l]),[[12,20,0],[60,20,0],[110,10,0]])
 // A column that is no use on the way is left alone.
 assert.deepEqual(flight([0,20,0],[20,5,0],[column(10,1,2,30)]),[[20,5,0]])
})

test('a column can be the goal itself',()=>{
 const l=column(12,0,2,20),m=column(50,0,2,20)
 assert.deepEqual(flight([0,6,0],l,[l,m]),[[12,20,0]])
 assert.deepEqual(flight([0,6,0],m,[l,m]),[[12,20,0],[50,20,0]])
 assert.equal(flight([0,3.8,0],l,[l]),null)
 assert.deepEqual(flight([12,3,0],l,[l]),[[12,20,0]])
})

test('from the ridge to the Needle it takes the first slate and then the second',()=>{
 const lifts=slates.map(([x,z,y])=>column(x,z,y,y+LIFT,false)),[x,z,y]=spots.needle,ways=new Set
 // Any place on the edge of the ridge, and any place near the rim of the Needle.
 for(let i=0;i<5;i++)for(let j=i;j<5;j++){
  lifts.forEach((l,k)=>{l.on=k===i||k===j})
  for(let e=-64;e<=-44;e++)for(let a=0;a<12;a++){const way=flight([43,13,e],[x+2.4*Math.sin(a),y-.4,z+2.4*Math.cos(a)],lifts);if(way)ways.add([i,j]+': '+way.slice(0,-1).map(p=>lifts.findIndex(l=>l.x===p[0])))}
 }
 assert.deepEqual([...ways],['0,1: 0,1'])
})
