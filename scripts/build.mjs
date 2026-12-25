import {build,transform} from 'esbuild'
import {createHash} from 'node:crypto'
import {copyFileSync,existsSync,mkdirSync,readFileSync,writeFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {squeeze,expand,write,read} from './pack.mjs'
const games=JSON.parse(readFileSync('games.json'))
// These pages carry everything they need, so the browser is told not to fetch anything for them,
// and to use only the scripts and styles that were put in here, known by their fingerprints.
const sha=text=>`'sha256-${createHash('sha256').update(text).digest('base64')}'`
const policy=(...rest)=>`<meta http-equiv="Content-Security-Policy" content="${["default-src 'none'",...rest,"base-uri 'none'","form-action 'none'"].join('; ')}">`
// Fonts under the same licence: whose they are, one after the other, and the licence itself only once.
const licences=(list=[])=>{
  const rest={};for(const text of list){const [first,...more]=text.split('\n\n');(rest[more.join('\n\n')]??=[]).push(first.trim())}
  return Object.entries(rest).map(([text,owners])=>'\n<!--\n'+[...owners,text].join('\n\n').replaceAll('--','—')+'-->').join('')
}
mkdirSync('dist',{recursive:true})
for (const game of games){
  const dir='games/'+game.slug+'/'
  // What both games use, the fonts above all, lies in a folder of its own.
  const at=name=>existsSync(dir+name)?dir+name:'games/common/'+name,file=name=>readFileSync(at(name),'utf8')
  const [tag,entry]=file('index.html').match(/<script type="module" src="([\w-]+\.js)"><\/script>/)
  const {outputFiles:[{text:js}]}=await build({entryPoints:[dir+entry],bundle:true,minify:true,write:false,format:'iife',target:'es2020',charset:'utf8'})
  const {code:styles}=await transform(file('style.css'),{loader:'css',minify:true,charset:'utf8'}),face=/@font-face\{([^}]*)\}/g,css=styles.replace(face,'')
  // Styles and code are packed together. The fonts are packed already, so they follow as they are, each with its name, its length and what it is for.
  const fonts=[...styles.matchAll(face)].map(([,rule])=>{
    const of=name=>rule.match(new RegExp('(?:^|;)'+name+':([^;]*)'))?.[1]
    return [of('font-family'),readFileSync(at(of('src').match(/^url\(([\w-]+\.woff2)\)$/)[1])),{weight:of('font-weight'),style:of('font-style')||'normal',display:of('font-display')}]
  })
  assert(fonts.length&&!js.includes('\0')&&!css.includes('url('))
  const plain=Buffer.from(css+'\0'+js),packed=squeeze(plain),all=Buffer.concat([packed,...fonts.map(([,bytes])=>bytes)]),text=write(all)
  assert(all.equals(read(text,all.length))&&plain.equals(expand(packed,plain.length)))
  // `read` and `expand` are sent along as they stand in pack.mjs.
  const {code:loader}=await transform(`(()=>{try{
    ${read}
    ${expand}
    const all=read('${text}',${all.length}),[css,js]=new TextDecoder().decode(expand(all,${plain.length})).split('\\0'),add=(name,text)=>{const e=document.createElement(name);e.textContent=text;document.head.append(e);return e}
    let at=${packed.length}
    for(const [name,size,rest] of ${JSON.stringify(fonts.map(([name,bytes,rest])=>[name,bytes.length,rest]))}){const f=new FontFace(name,all.slice(at,at+=size),rest);document.fonts.add(f);f.load().catch(()=>{})}
    add('style',css)
    document.body.hidden=false
    add('script',js).remove()
  }catch(e){document.body.hidden=false;document.body.innerHTML='<p role="alert" style="position:fixed;inset:0;margin:auto;height:fit-content;max-width:19em;padding:24px;font-size:19px;line-height:1.5;text-align:center">This browser is too old for the game. Update it, or open this page in another one.</p>';console.error(e)}})()`,{minify:true,target:'es2020'})
  const inside=loader.trim(),html=file('index.html').replace('<meta charset="utf-8">',tag=>tag+'\n'+policy('script-src '+sha(inside)+' '+sha(js),'style-src '+sha(css),"style-src-attr 'unsafe-inline'")).replace(/\s*<link rel="stylesheet" href="style.css">/,'').replace('<body>','<body hidden>')
    .replace(tag,()=>'<script>'+inside+'</script>')+licences(game.licenses?.map(file))
  assert(html.includes(text)&&html.includes('Content-Security-Policy')&&!/<(?:script|link|img) [^>]*(?:src|href)=/.test(html))
  writeFileSync('dist/'+game.slug+'.html',html)
  // The same game in separate files, for a site whose own policy allows nothing inline.
  const loose='dist/'+game.slug+'/';mkdirSync(loose,{recursive:true})
  writeFileSync(loose+'index.html',file('index.html').replace(tag,()=>'<script src="game.js"></script>')+licences(game.licenses?.map(file)))
  writeFileSync(loose+'style.css',styles);writeFileSync(loose+'game.js',js)
  for(const [,font] of styles.matchAll(/url\(([\w-]+\.woff2)\)/g))copyFileSync(at(font),loose+font)
  const bytes=Buffer.byteLength(html),budget=game.budget||420000
  console.log(game.slug,bytes,'bytes of',budget)
  // A single self-contained page should stay quick to load on a phone.
  assert(bytes<=budget,game.slug+' is '+bytes+' bytes, over its '+budget+' byte budget')
}

// Export a static gallery and a portable manifest for a separate portfolio.
const escape=value=>value.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
const catalog=games.map(({title,slug,chapter,description,url,cover})=>{
  const mime=cover.endsWith('.jpg')?'jpeg':'webp'
  const image='data:image/'+mime+';base64,'+readFileSync(cover).toString('base64')
  return {title,slug,chapter,description,url,cover:image,file:slug+'.html'}
})
writeFileSync('dist/games.json',JSON.stringify(catalog))
const style=`
body{background:#faf6ee;color:#1f2b33;margin:0 auto;width:min(92%,1040px);font:18px/1.55 system-ui;padding:6vh 0}
h1,h2{font:normal clamp(42px,6vw,72px)/1 Georgia;margin:.28em 0 .6em;letter-spacing:-.04em}
h2{font-size:clamp(32px,5vw,52px)}small{font:bold 13px system-ui;letter-spacing:.14em;text-transform:uppercase}
article{display:grid;grid-template-columns:1.2fr 1fr;align-items:center;gap:5%;padding:32px 0;border-top:1px solid #1f2b331f}
img{width:100%;border-radius:22px}a{display:inline-block;background:#1f2b33;color:white;padding:12px 22px;border-radius:30px;text-decoration:none;font-weight:600}
a:hover,a:focus-visible{background:#b5772f}@media(max-width:720px){article{display:block}img{margin-bottom:20px}}
`
writeFileSync('dist/index.html',`<!doctype html><html lang="en"><meta charset="utf-8">
${policy('style-src '+sha(style),'img-src data:')}
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Games by Jia Hui</title>
<style>${style}</style><main><small>Jia Hui / Portfolio</small><h1>Games</h1>
${catalog.map(g=>`<article><img alt="" src="${g.cover}"><div><small>${escape(g.chapter||'Browser game')}</small>
<h2>${escape(g.title)}</h2><p>${escape(g.description)}</p>
<a href="${g.file}" aria-label="Play ${escape(g.title)}">Play game &nbsp; ↗</a></div></article>`).join('')}
</main></html>`)
