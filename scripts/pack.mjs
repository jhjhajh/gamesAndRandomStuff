// How a page is made small. What comes out is text that fits between two quotes, and two short functions that the page carries along to read it.
import {compress} from 'lzma1'

// LZMA, set for plain text: how a letter is written depends on the one before it, and not on where in the text it stands.
// The first 13 bytes only repeat these settings and the length.
export const squeeze=bytes=>compress(bytes,{preset:9,lc:4,lp:0,pb:0}).slice(13)

// The way back. It is sent along as it stands here, so it must not use anything from outside.
// Every yes or no is guessed first, with odds that follow what came before, and only the surprise is stored.
export function expand(bytes,size){
  const out=new Uint8Array(size),odds=new Uint16Array(13308).fill(1024)
  let at=1,code=0,range=-1,end=0,state=0,a=0,b=0,c=0,d=0
  while(at<5)code=code<<8|bytes[at++]
  const more=()=>{if(range>>>0<16777216){range<<=8;code=code<<8|bytes[at++]}}
  const bit=i=>{
    const p=odds[i],low=Math.imul(range>>>11,p),yes=code>>>0>=low>>>0?1:0
    if(yes){range=range-low|0;code=code-low|0;odds[i]=p-(p>>5)}else{range=low;odds[i]=p+(2048-p>>5)}
    more();return yes
  }
  // A number of `n` bits, the highest or the lowest first.
  const down=(from,n)=>{let m=1;for(let i=n;i--;)m=m*2+bit(from+m);return m-(1<<n)}
  const up=(from,n)=>{let m=1,sum=0;for(let i=0;i<n;i++){const k=bit(from+m);m=m*2+k;sum|=k<<i}return sum}
  const count=from=>bit(from)?bit(from+1)?16+down(from+18,8):8+down(from+10,3):down(from+2,3)
  while(end<size){
    if(!bit(state)){
      // One new letter. After a repeated piece, the letter that would have come next in it helps to guess.
      const from=1020+768*((end?out[end-1]:0)>>4);let s=1
      if(state>6)for(let m=out[end-a-1];s<256;){const k=m>>7&1,got=bit(from+(k+1<<8)+s);m<<=1;s=s*2+got;if(k!==got)break}
      while(s<256)s=s*2+bit(from+s)
      out[end++]=s;state=state<4?0:state<10?state-3:state-6;continue
    }
    // A piece that was there before, `a` letters back. The last four distances are remembered.
    let n
    if(bit(12+state)){
      if(bit(24+state)){let far=b;if(bit(36+state)){if(bit(48+state)){far=d;d=c}else far=c;c=b}b=a;a=far}
      else if(!bit(60+state)){state=state<7?9:11;out[end]=out[end-a-1];end++;continue}
      n=count(746);state=state<7?8:11
    }else{
      d=c;c=b;b=a;n=count(472);state=state<7?7:10;a=down(72+64*Math.min(n,3),6)
      if(a>3){
        const slot=a,k=(slot>>1)-1;a=(2|slot&1)<<k
        if(slot<14)a+=up(328+a-slot,k)
        else{let far=0;for(let i=k-4;i--;){range=range>>>1;const yes=code>>>0>=range?1:0;if(yes)code=code-range|0;far=far*2+yes;more()}a+=far*16+up(456,4)}
      }
    }
    for(n+=2;n--;end++)out[end]=out[end-a-1]
  }
  return out
}

// Bytes as text: two characters out of 91 carry 13 bits, a good deal more than base64 does.
export const write=bytes=>{
  const letters=Array.from({length:94},(_,i)=>String.fromCharCode(i+33)).filter(c=>!"'<\\".includes(c));let out='',held=0,bits=0
  const put=n=>out+=letters[n/91|0]+letters[n%91]
  for(const b of bytes){held|=b<<bits;bits+=8;if(bits>12){put(held&8191);held>>=13;bits-=13}}
  if(bits)put(held)
  return out
}
export function read(text,size){
  const out=new Uint8Array(size),at=i=>{const c=text.charCodeAt(i);return c-33-(c>39)-(c>60)-(c>92)}
  for(let i=0,k=0,held=0,bits=0;i<text.length;i+=2)for(held|=at(i)*91+at(i+1)<<bits,bits+=13;bits>7;bits-=8){out[k++]=held;held>>=8}
  return out
}
