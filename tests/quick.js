// With QUICK=1 a page works everything out as always, but the graphics card is never asked to paint. Without a real one the tests are ten times as fast that way.
// With QUICK=4 it paints every fourth picture, or as many as a test asks for in `__EVERY__`. What only shows in the picture is for the runs that paint. A test that looks at the picture itself sets `__PAINT__`.
export const quick=Number(process.env.QUICK||0)
export const unpainted=(every=1)=>{
  let turn=0
  if(every>1){const next=window.requestAnimationFrame.bind(window);window.requestAnimationFrame=f=>next(t=>{turn++;f(t)})}
  const get=HTMLCanvasElement.prototype.getContext
  HTMLCanvasElement.prototype.getContext=function(kind,...more){
    const gl=get.call(this,kind,...more)
    if(gl&&kind==='webgl2')for(const name of ['drawElements','drawArrays','drawElementsInstanced','drawArraysInstanced']){const draw=gl[name].bind(gl);gl[name]=(...all)=>{if(window.__PAINT__||every>1&&turn%(window.__EVERY__||every)===0)draw(...all)}}
    return gl
  }
}
