// What can be heard by itself: the weather that Pip stands in, the sea when it is near, the air under the umbrella, and now and then a few
// plucked notes. All of it is made here out of filtered noise and sine waves, so the game needs no audio files.
// `air()` says what there is to hear, each from 0 to 1: rain, snow, wind, sun, sea, the air rushing past, and the quiet of a room.
const {random,sin,min,max}=Math
const beds=[
 // Which part of the noise it is: filter, pitch, sharpness. Then how loud, and how much it comes and goes and how quickly.
 ['highpass',1700,.2,.075,.12,.9],['lowpass',260,.3,.05,.3,.23],['bandpass',430,.9,.2,.5,.37],['bandpass',240,7,.05,.5,1.3],['lowpass',480,.4,.13,.75,.62],['bandpass',760,.7,.16,.25,.8],['lowpass',190,.4,.05,.1,.2]
]
// A walk through G in four short lines and an answer. Every note is plucked and left to ring.
const theme=[[392,494,587,740],[330,494,659],[294,440,587,659],[262,392,494,587],[294,370,440,587],[392,587,494]]
export function ambience({tone,context,air}){
 let on=null,buffer=null,beat=0,phrase=0
 function noise(ctx){
  if(buffer)return buffer
  buffer=ctx.createBuffer(1,ctx.sampleRate*4,ctx.sampleRate);const d=buffer.getChannelData(0),n=d.length;let v=0
  // Half of it is soft and low, half of it hisses, so that every filter finds something to keep.
  for(let k=0;k<n;k++){const r=random()*2-1;v=(v+.04*r)/1.02;d[k]=v*4+r*.22}
  // Blend the ends so the loop has no click.
  for(let k=0;k<4000;k++)d[k]=d[k]*k/4000+d[n-4000+k]*(1-k/4000)
  return buffer
 }
 const source=(ctx,type,freq,q)=>{
  const s=ctx.createBufferSource(),f=ctx.createBiquadFilter(),g=ctx.createGain();s.buffer=noise(ctx);s.loop=true;s.loopEnd=s.buffer.duration-4000/ctx.sampleRate
  f.type=type;f.frequency.value=freq;f.Q.value=q;g.gain.value=0;s.connect(f);f.connect(g);g.connect(ctx.destination);return {s,f,g}
 }
 function stop(){for(const {s,g} of on||[]){g.disconnect();try{s.stop()}catch{}}on=null}
 // Four times a second it follows Pip about.
 function tick(){
  const ctx=context();if(!ctx)return
  on??=beds.map(([type,freq,q])=>{const b=source(ctx,type,freq,q);b.s.start(0,random()*3);return b})
  const t=ctx.currentTime,all=air();beat++
  on.forEach(({f,g},i)=>{const [,freq,,loud,sway,pace]=beds[i],s=sin(t*pace+i*2)*.6+sin(t*pace*.37+i)*.4;g.gain.setTargetAtTime(max(0,all[i])*loud*(1-sway/2+sway/2*s),t,.35);if(i===2||i===5)f.frequency.setTargetAtTime(freq*(1+.4*s),t,.6)})
  if(beat%46===18)theme[phrase++%theme.length].forEach((n,k)=>pluck(n,k*.36))
 }
 const pluck=(f,lag,v=.024)=>{tone(f,2,lag,v);tone(f*2.01,.8,lag,v*.3);tone(f*4.1,.25,lag,v*.12)}
 // A gust that rises and falls again, by the pitch it goes through.
 function gust(from,to,long,loud){
  const ctx=context();if(!ctx)return
  const {s,f,g}=source(ctx,'bandpass',from,1.2),t=ctx.currentTime;f.frequency.linearRampToValueAtTime(to,t+long*.45);f.frequency.linearRampToValueAtTime(from,t+long);g.gain.linearRampToValueAtTime(loud,t+long*.35);g.gain.linearRampToValueAtTime(0,t+long);s.start(t,random()*2);s.stop(t+long);s.onended=()=>g.disconnect()
 }
 // Each jar has a sound of its own, `k` as loud.
 const jars=[
  k=>{for(let i=0;i<16;i++)tone(1500+1500*random(),.05,i*.045+.03*random(),.016*k);gust(2600,2200,.9,.1*k)},
  k=>{[1976,1568,1319,1175].forEach((n,i)=>{tone(n,.9,i*.1,.016*k);tone(n*2.76,.3,i*.1,.004*k)})},
  k=>{gust(260,950,1.1,.42*k)},
  k=>{[392,494,587,784].forEach((n,i)=>{tone(n,1.1,i*.06,.022*k);tone(n*1.005,1.1,i*.06,.014*k)})}
 ]
 return {
  tick,stop,pluck,jar:(i,k=1)=>jars[i](k),
  // The umbrella opens, and closes again.
  brolly(up){for(const [f,lag] of up?[[180,0],[240,.05],[330,.09]]:[[300,0],[200,.06]])tone(f,.08,lag,.05);gust(up?300:500,up?900:240,.4,min(.3,.3))}
 }
}
