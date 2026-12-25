import {sorry} from '../common/rescue.js'
import {rescue} from './saves.js'
// Signs and labels in the world are drawn once, so the typeface has to be ready first.
const ready=document.fonts?.load('600 20px Fraunces','LATE 1234')
const late=new Promise(done=>setTimeout(done,1500))
if(document.createElement('canvas').getContext('webgl2'))Promise.race([ready,late]).catch(()=>{}).then(()=>import('./game.js')).catch(e=>{e?.graphics?sorry():rescue();throw e})
else sorry()
