// A quiet bed of sound for each room, made from filtered noise and a few plucked
// notes, so the game needs no audio files. game.js passes in its own `tone`.
const beds=[
 ['lowpass',520,.4,.030],['lowpass',210,.4,.016],['lowpass',240,.4,.014],['bandpass',900,.5,.008],['lowpass',230,.4,.014],['lowpass',180,.4,.013],
 ['bandpass',420,.9,.024],['lowpass',150,.6,.026],['bandpass',330,1.2,.036],['lowpass',420,.4,.026],['lowpass',170,.8,.050],['bandpass',380,.9,.024],['lowpass',640,.5,.058]
]
// A simple theme in C. It never repeats the lullaby before the player has found it.
const theme=[[523,659,784],[440,523,659],[392,494,587],[349,440,523],[523,587,659,784],[659,587,523]]
export function ambience({tone,context,muted}){
 let bed=null,buffer=null,beat=0,phrase=0
 function drop(fade){
  if(!bed)return
  const {source,gain,ctx}=bed;bed=null
  const end=()=>{gain.disconnect();try{source.stop()}catch{}}
  if(!fade)return end()
  gain.gain.setTargetAtTime(0,ctx.currentTime,.3);setTimeout(end,1500)
 }
 function room(i){
  const ctx=context()
  if(muted()||!ctx||bed?.room===i)return
  drop(true)
  if(!buffer){
   buffer=ctx.createBuffer(1,ctx.sampleRate*4,ctx.sampleRate)
   const d=buffer.getChannelData(0),n=d.length;let v=0
   for(let k=0;k<n;k++){v=(v+.04*(Math.random()*2-1))/1.02;d[k]=v*5}
   // Blend the ends so the loop has no click.
   for(let k=0;k<4000;k++)d[k]=d[k]*k/4000+d[n-4000+k]*(1-k/4000)
  }
  const [type,freq,q,level]=beds[i]||beds[0]
  const source=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),gain=ctx.createGain()
  source.buffer=buffer;source.loop=true;source.loopEnd=buffer.duration-4000/ctx.sampleRate
  filter.type=type;filter.frequency.value=freq;filter.Q.value=q
  gain.gain.value=0;gain.gain.setTargetAtTime(level*3,ctx.currentTime,.8)
  source.connect(filter);filter.connect(gain);gain.connect(ctx.destination);source.start()
  bed={room:i,source,gain,ctx}
 }
 const pluck=(f,lag,v=.026)=>{tone(f,1.9,lag,v);tone(f*2.01,.8,lag,v*.3);tone(f*4.1,.25,lag,v*.12)}
 // Called about once a second while someone is playing.
 function tick(i,{lullaby,storm}){
  if(muted()||!context())return
  room(i);beat++
  if(i===1||i===7)tone(beat%2?790:586,.06,0,.016)
  if(i===10){tone(70,.09,0,.05);tone(62,.09,.16,.04)}
  if(i===0&&beat%7===3)for(let k=0;k<3;k++)tone(2500+500*Math.random(),.07,k*.11,.010)
  if(i===3&&beat%5===2)tone(1150,.05,0,.014)
  if(i===12&&storm&&beat%13===5){tone(52,2.6,0,.09);tone(41,3,.2,.08)}
  if(beat%11===4){
   const notes=lullaby&&phrase%2?lullaby:theme[phrase%theme.length]
   phrase++
   notes.forEach((f,k)=>pluck(f*(i===8||i===12?.5:1),k*.34))
  }
 }
 return {room,tick,stop:()=>drop(false),pluck}
}
