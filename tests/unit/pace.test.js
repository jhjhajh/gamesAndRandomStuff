// How sharp the picture is. Nobody can try every phone, so here are some screens on paper:
// how often each asks for a picture, and how long one takes, partly for every million dots.
import test from 'node:test'
import assert from 'node:assert/strict'
import {sharpness} from '../../games/bellweather/pace.js'

// Two minutes of walking for twenty seconds and standing for three. `hitch` lists moments when the computer was busy with something else.
function run({w,h,dpr,beat,fixed,per,hitch=[]}){
  const all=w*h*Math.min(dpr,2)**2,me=sharpness();let t=0,behind=0,changes=0,shown=0,late=0
  while(t<120000){
    if(t%23000>20000){t+=beat;me.tick(t);behind=0;continue}
    const busy=hitch.some(at=>t>=at&&t<at+500);let took=busy?40:beat
    if(!busy){behind+=fixed+per*Math.min(me.dots,all)/1e6-beat;if(behind>0){const missed=Math.ceil(behind/beat);took+=missed*beat;behind-=missed*beat}behind=Math.max(behind,-beat)}
    t+=took;me.tick(t);if(me.judge(took,t,all))changes++;if(t>60000){shown++;if(took>beat*1.4)late++}
  }
  return {share:Math.min(1,me.dots/all),late:late/shown,changes}
}
const hz60=1000/60

test('a fast computer with a screen of 60 pictures a second gets every dot',()=>{
  const r=run({w:1470,h:840,dpr:2,beat:hz60,fixed:2,per:1.2});assert.equal(r.share,1);assert.ok(r.changes<=5)
})
test('three hitches do not make the picture coarse for good',()=>{
  assert.ok(run({w:1470,h:840,dpr:2,beat:hz60,fixed:2,per:1.2,hitch:[5000,30000,50000]}).share>.36)
})
test('two pictures asked for almost at once do not spoil the measure',()=>{
  // That happens as the page opens, and now and then later on.
  for(const which of [0,1,2400]){
    const me=sharpness();let t=0;for(let i=0;i<7000;i++){const gap=i===which?3:hz60;t+=gap;me.tick(t);me.judge(gap,t,4.9e6)}
    assert.ok(me.dots>=4.9e6,`picture ${which}: ${me.dots}`)
  }
})
test('a phone saving its battery at 30 pictures a second stays sharp',()=>{
  assert.equal(run({w:390,h:760,dpr:3,beat:1000/30,fixed:2,per:2}).share,1)
})
test('a fast screen of 120 pictures a second gets nearly every dot',()=>{
  const r=run({w:1512,h:850,dpr:2,beat:1000/120,fixed:1.5,per:1.6});assert.ok(r.share>.9&&r.late<.15,JSON.stringify(r))
})
test('a weak phone gets fewer dots until it keeps up',()=>{
  const r=run({w:412,h:780,dpr:2.625,beat:hz60,fixed:5,per:22});assert.ok(r.share<.6&&r.late<.2,JSON.stringify(r))
})
test('a computer that never keeps up is not made coarser without end',()=>{
  const me=sharpness();let t=0;for(let i=0;i<6000;i++){t+=100;me.tick(t-83);me.tick(t);me.judge(100,t,4e6)}
  assert.ok(me.dots>4.5e5&&me.dots<6.4e5,String(me.dots))
})
