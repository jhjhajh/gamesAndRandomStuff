// With QUICK=1 a page works everything out as always, but the graphics card is never asked to paint. Without a real one the tests are ten times as fast that way.
// What only shows in the picture is for the runs without it.
export const quick=process.env.QUICK==='1'
export const unpainted=()=>{
  const get=HTMLCanvasElement.prototype.getContext
  HTMLCanvasElement.prototype.getContext=function(kind,...more){
    const gl=get.call(this,kind,...more)
    if(gl&&kind==='webgl2')for(const draw of ['drawElements','drawArrays','drawElementsInstanced','drawArraysInstanced'])gl[draw]=()=>{}
    return gl
  }
}
