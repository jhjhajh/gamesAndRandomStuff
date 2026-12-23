import {rescue} from './rescue.js'
// Signs and labels in the world are drawn once, so the typeface has to be ready first.
const ready=document.fonts?.load('600 20px Fraunces','WREN 17')
const late=new Promise(done=>setTimeout(done,1500))
if(document.createElement('canvas').getContext('webgl2'))Promise.race([ready,late]).catch(()=>{}).then(()=>import('./game.js')).catch(e=>{rescue();throw e})
else document.body.innerHTML='<p role="alert">This game is drawn with WebGL 2, which is missing or switched off in this browser. Try another one, or switch on hardware acceleration in the settings.</p>'
