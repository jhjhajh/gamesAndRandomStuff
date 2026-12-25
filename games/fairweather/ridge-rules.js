// The windy ridge and the Needle. How a puzzle is written down stands in station-rules.js.
import {RAIN,SNOW,WIND,SUN} from './valley.js'

// ── Flags ──────────────────────────────────────────────────────────
// Three names, two things to do, three things. Upside down means "don't".
export const flags=['disc','frame','cross','half','triangle','bar','slash','backslash']
const [OTIS,TILDA,BRUNO,COME,BRING,TEA,SLEDGE,CAKE]=flags.keys()
// On the line a flag is twice its number plus one, and one more upside down. 0 is an empty place.
export const up=f=>2*f+1,down=f=>2*f+2,kind=v=>(v-1)>>1,turned=v=>!(v%2)
// What the log says was hoisted, from the top, and what came of it.
export const log=[
 [[up(OTIS),up(COME)],'Otis came up. He brought the bees, by mistake.'],
 [[up(TILDA),up(COME),up(TEA)],'Tilda came to tea.'],
 [[up(OTIS),down(COME),up(TEA)],'Made tea. Otis stayed at home. He says he was told to.'],
 [[up(BRUNO),up(BRING),up(SLEDGE)],'Bruno brought the sledge. There was no snow up here. He was very good about it.'],
 [[up(TILDA),up(BRING),up(CAKE)],'Tilda brought cake. It was pumpkin.']
]
const same=(a,b)=>a.length===b.length&&a.every((v,i)=>v===b[i])
// Come to tea, and don't bring the sledge. Either may come first.
export const asked=[[up(BRUNO),up(COME),up(TEA),down(BRING),up(SLEDGE)],[up(BRUNO),down(BRING),up(SLEDGE),up(COME),up(TEA)]]
// What somebody does who reads a line of flags: who, and a list of [verb, don't, thing].
export function sense(line){
 const who=line.length&&kind(line[0])<COME&&!turned(line[0])?kind(line[0]):-1,acts=[]
 if(who<0)return null
 for(let i=1;i<line.length;){const v=kind(line[i]),dont=turned(line[i]);if(v!==COME&&v!==BRING)return null
  const what=line[i+1]&&kind(line[i+1])>BRING&&!turned(line[i+1])?kind(line[i+1]):-1;if(what<0&&v===BRING)return null
  acts.push([v,dont,what]);i+=what<0?1:2}
 return acts.length?{who,acts}:null
}
function answer(line){
 if(!line.length)return 'An empty line goes up. It is the calmest thing anybody up here has ever said.'
 const s=sense(line);if(!s)return 'Nobody moves. It may not have been a sentence.'
 if(s.who===OTIS)return 'Otis steps out of his van, looks up here and goes back in.'
 if(s.who===TILDA)return 'Down in the garden Tilda puts one hand over her eyes, reads it and shows it to the slug.'
 const act=v=>s.acts.find(a=>a[0]===v),come=act(COME),bring=act(BRING)
 if(bring&&!bring[1]&&bring[2]===SLEDGE)return 'On the hill Bruno gets the sledge out. “Not agai!” says Signe.'
 if(come?.[1])return 'On the hill Bruno reads it and sits down again, a little lower than before.'
 if(come&&!bring)return 'On the hill Bruno gets up at once and takes the sledge by its string. Signe waves until he puts it back.'
 return 'On the hill Bruno reads it twice and scratches his hat.'
}
// Parts 0 to 5 are the places on the line from the top, 6 to 13 the flags in the locker, 14 the rope that hoists them.
// A flag out of the locker goes to the first free place. On the line a tap turns it over, and the next takes it off.
const mast=read=>({
 start:()=>Array(6).fill(0),
 tap(a,i){
  if(i<6){if(!a[i])return false;if(turned(a[i]))a[i]=0;else a[i]++;return false}
  if(i<14){const free=a.indexOf(0);if(free<0)return 'The line is full.';a[free]=up(i-6);return false}
  return read(a.filter(Boolean))
 }
})
const hoist=line=>line.flatMap((v,i)=>turned(v)?[6+kind(v),i]:[6+kind(v)]).concat(14)
export const signal={...mast(line=>asked.some(m=>same(m,line))||answer(line)),steps:hoist(asked[0])}
// What Bruno hoisted, and how it looks from behind, through the telescope: the two slanting stripes change places.
export const sent=[up(COME),up(TEA),up(BRING),up(CAKE),down(BRING),up(SLEDGE)]
export const seen=sent.map(v=>kind(v)===CAKE?up(SLEDGE):kind(v)===SLEDGE?up(CAKE):v)
export const reply={
 ...mast(line=>same(line,sent)||(same(line,seen)?'On the hill somebody shakes his head. One can see it from here. “The sled? After all tha?” says Signe.':line.length?'On the hill he hoists it all again, a little more slowly.':'He waits.')),
 steps:hoist(sent)
}

// ── A quiet minute ─────────────────────────────────────────────────
// Seven squares by seven: `T` the table, `L` a lantern, `#` a barrel.
export const terrace=['.......','....L#.','.......','..T....','.L..L.#','.#.....','....#..'].join('')
const N=7,SIDES=[[0,-1],[1,0],[0,1],[-1,0]]
export const flames=[...terrace].flatMap((c,i)=>c==='T'||c==='L'?[i]:[])
export const screens=6
// The two squares that can keep the wind off a square, on the side it comes from: from the back, the right, the front, the left.
const before=(p,[x,y])=>[1,2].map(n=>[p%N+x*n,(p/N|0)+y*n]).filter(([a,b])=>a>=0&&b>=0&&a<N&&b<N).map(([a,b])=>b*N+a)
// For each flame, on which of the four sides it is out of the wind.
export const calm=a=>flames.map(p=>SIDES.map(s=>before(p,s).some(q=>a[q]||terrace[q]!=='.')))
export const lee={
 start:()=>Array(49).fill(0),
 tap(a,i){
  if(terrace[i]!=='.')return {T:'The table is screwed down. So is one of the cards.',L:'It is tied to the terrace.','#':'It is full of something. It does not say what.'}[terrace[i]]
  if(!a[i]&&a.filter(Boolean).length===screens)return 'That was the last one. Six is all Otis would lend.'
  a[i]=1-a[i];return calm(a).flat().every(Boolean)
 },
 steps:[4,9,22,25,28,30]
}

// ── Thursday's kite ────────────────────────────────────────────────
// Parts 0 to 4 are the slates, see `slates` in valley.js, 5 the kite. The array has the two that are warm, the older one first.
export const needle={
 start:()=>[-1,-1],
 tap(a,i,{jar=-1}){
  if(i===5)return jar<0
  const at=a.indexOf(i)
  if(jar===SUN){if(at===1)return false;if(at===0)a.reverse();else{a[0]=a[1];a[1]=i}return false}
  if((jar===RAIN||jar===SNOW)&&at>=0){a[at]=at?a[0]:-1;a[0]=-1;return 'It hisses and goes cold.'}
  return false
 },
 steps:[[SUN,0],[SUN,1],5]
}

// ── For over the table ─────────────────────────────────────────────
// Whether there is salt in the flags, whether they are wet, and whether they hang over the table already.
const SALT=0,WET=1,THERE=2
export const bunting={
 start:()=>[1,0,0],
 tap(a,i,{jar=-1}){
  if(jar<0){
   if(a[THERE])return a[WET]?'It drips on the tablecloth.':false
   if(a[SALT])return 'It is as stiff as a board and does not fold. That is all salt.'
   a[THERE]=1;return !a[WET]||'Mica takes one end and the wind takes the other. Now it hangs over the table and drips on the cloth. Signe can see that from up there.'
  }
  if(jar===RAIN){const [salt,wet]=a;a[SALT]=0;a[WET]=1;return salt?'The salt runs out of them in white threads. Now they are soft, and wet.':wet?'They were wet already.':'Now they are wet again.'}
  if(jar===SNOW)return a[SALT]?'White on white. It makes no difference to anybody.':a[WET]?'Now it is stiff again, but with ice.':false
  if(a[SALT])return jar===WIND?'It rattles like cutlery. The salt is still in it.':'It dries. It was dry.'
  const wet=a[WET];a[WET]=0;return a[THERE]?true:wet?'They dry, and they stay soft. Now they can be folded.':'They are dry. They only want to be folded.'
 },
 steps:[[RAIN,0],[WIND,0],0]
}
