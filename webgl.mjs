import {firefox} from '@playwright/test'
const prefs={plain:{},forced:{'webgl.force-enabled':true,'webgl.disabled':false},egl:{'webgl.force-enabled':true,'gfx.x11-egl.force-enabled':true,'widget.dmabuf.force-enabled':false},soft:{'webgl.force-enabled':true,'webgl.out-of-process':false,'gfx.webrender.software':true}}
for(const headless of process.argv[2]==='xvfb'?[true,false]:[true])for(const [name,firefoxUserPrefs] of Object.entries(prefs)){
  try{
    const b=await firefox.launch({headless,firefoxUserPrefs,timeout:40000}),p=await b.newPage()
    const got=await p.evaluate(()=>{const c=document.createElement('canvas');let why='';c.addEventListener('webglcontextcreationerror',e=>why=e.statusMessage);const gl=c.getContext('webgl2');if(!gl)return 'none: '+why;const i=gl.getExtension('WEBGL_debug_renderer_info');return gl.getParameter(gl.RENDERER)+' | '+(i?gl.getParameter(i.UNMASKED_RENDERER_WEBGL):'')})
    console.log(process.argv[2],headless?'headless':'headed',name,'->',got);await b.close()
  }catch(e){console.log(process.argv[2],headless?'headless':'headed',name,'-> failed',e.message.split('\n')[0])}
}
