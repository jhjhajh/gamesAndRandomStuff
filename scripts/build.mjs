import {build,transform} from 'esbuild'
import {gzipSync} from 'node:zlib'
import {createHash} from 'node:crypto'
import {readFileSync,mkdirSync,writeFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const games=JSON.parse(readFileSync('games.json'))
// These pages carry everything they need, so the browser is told not to fetch anything for them,
// and to use only the scripts and styles that were put in here, known by their fingerprints.
const sha=text=>`'sha256-${createHash('sha256').update(text).digest('base64')}'`
const policy=(...rest)=>`<meta http-equiv="Content-Security-Policy" content="${["default-src 'none'",...rest,"base-uri 'none'","form-action 'none'"].join('; ')}">`
mkdirSync('dist',{recursive:true})
for (const game of games){
  const dir='games/'+game.slug+'/'
  const read=file=>readFileSync(dir+file,'utf8')
  const [tag,entry]=read('index.html').match(/<script type="module" src="([\w-]+\.js)"><\/script>/)
  const {outputFiles}=await build({entryPoints:[dir+entry],bundle:true,minify:true,write:false,format:'iife',target:'es2020'})
  // The styles are packed with the code. Only the fonts stay outside, because they are packed already.
  const {code:css}=await transform(read('style.css'),{loader:'css',minify:true}),font=/@font-face\{[^}]*\}/g
  const fonts=css.match(font).join('').replace(/url\(([^()]+\.woff2)\)/g,(_,name)=>'url(data:font/woff2;base64,'+readFileSync(dir+name).toString('base64')+')'),rest=css.replace(font,'')
  assert(!outputFiles[0].text.includes('\0')&&!rest.includes('url('))
  const code=gzipSync(rest+'\0'+outputFiles[0].text,{level:9}).toString('base64')
  const loader=`(async()=>{try{
    const data=Uint8Array.from(atob('${code}'),c=>c.charCodeAt(0))
    const stream=new Blob([data]).stream().pipeThrough(new DecompressionStream('gzip'))
    const [css,js]=(await new Response(stream).text()).split('\\0')
    document.querySelector('style').append(css)
    document.body.hidden=false
    const script=document.createElement('script')
    script.textContent=js
    document.body.append(script)
    script.remove()
  }catch(e){document.body.hidden=false;document.body.innerHTML='<p role="alert" style="position:fixed;inset:0;margin:auto;height:fit-content;max-width:19em;padding:24px;font-size:19px;line-height:1.5;text-align:center">This browser is too old for the game. Update it, or open this page in another one.</p>';console.error(e)}})()`
  // The style element is checked twice: as it arrives, and once the rest has been added to it.
  let html=read('index.html').replace('<meta charset="utf-8">',tag=>tag+'\n'+policy('script-src '+sha(loader)+' '+sha(outputFiles[0].text),'style-src '+sha(fonts)+' '+sha(fonts+rest),"style-src-attr 'unsafe-inline'",'font-src data:')).replace('<link rel="stylesheet" href="style.css">',()=>'<style>'+fonts+'</style>').replace('<body>','<body hidden>')
    .replace(tag,()=>'<script>'+loader+'</script>')
  assert(html.includes(code)&&html.includes('Content-Security-Policy')&&!/<(?:script|link|img) [^>]*(?:src|href)=/.test(html))
  for(const f of game.licenses||[])html+='\n<!--'+read(f).replaceAll('--','—')+'-->'
  writeFileSync('dist/'+game.slug+'.html',html)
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
