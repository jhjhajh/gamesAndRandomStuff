// Orthographic triangle rasterizer for devices without WebGL
export function software(canvas,T){
 const ctx=canvas.getContext('2d'),textures=new WeakMap
 let w,h,frame,depth
 return {setSize(a,b){
 w=canvas.width=Math.floor(a);h=canvas.height=Math.floor(b)
 frame=ctx.createImageData(w,h);depth=new Float32Array(w*h)
 },render(scene,cam){
 scene.updateMatrixWorld();cam.updateMatrixWorld()
 let vp=new T.Matrix4().multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse),m=new T.Matrix4(),v=new T.Vector3(),n=new T.Vector3(),nm=new T.Matrix3(),pixels=new Uint32Array(frame.data.buffer)
 pixels.fill(0);depth.fill(2)
 scene.traverseVisible(obj=>{
 if(!obj.layers.test(cam.layers)||!obj.isMesh||obj.material.transparent)return
 m.multiplyMatrices(vp,obj.matrixWorld)
 nm.getNormalMatrix(obj.matrixWorld)
 const {position:p,uv}=obj.geometry.attributes,idx=obj.geometry.index?.array,verts=obj.geometry.userData.scratch??=new Float32Array(p.count*3),color=obj.material.color.clone().convertLinearToSRGB(),map=obj.material.map
 if(map&&!textures.has(map)){let a=map.image;textures.set(map,new Uint32Array(a.getContext('2d').getImageData(0,0,a.width,a.height).data.buffer))}
 const tex=textures.get(map)
 for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).applyMatrix4(m);verts[i*3]=(1+v.x)*w/2;verts[i*3+1]=(1-v.y)*h/2;verts[i*3+2]=v.z}
 for(let i=0;i<(idx?idx.length:p.count);i+=3){
 let a=(idx?idx[i]:i)*3,b=(idx?idx[i+1]:i+1)*3,c=(idx?idx[i+2]:i+2)*3
 let x=verts[a],y=verts[a+1],z=verts[a+2],u=verts[b]-x,t=verts[b+1]-y,l=verts[c]-x,k=verts[c+1]-y,det=u*k-l*t
 if(det>=0)continue
 let x1=Math.max(0,Math.ceil(x+Math.min(0,u,l))),x2=Math.min(w-1,Math.floor(x+Math.max(0,u,l))),y1=Math.max(0,Math.ceil(y+Math.min(0,t,k))),y2=Math.min(h-1,Math.floor(y+Math.max(0,t,k)))
 if(x1>x2||y1>y2)continue
 let rgb=obj.geometry.userData.rgb?.[i/3];if(!rgb){let P=p.array,A=P[b]-P[a],B=P[b+1]-P[a+1],C=P[b+2]-P[a+2],D=P[c]-P[a],E=P[c+1]-P[a+1],F=P[c+2]-P[a+2]
 n.set(B*F-C*E,C*D-A*F,A*E-B*D).applyNormalMatrix(nm)
 let s=.72+.1*n.y+.36*Math.max(0,.34*n.x+.8*n.y+.48*n.z)
 rgb=0xff000000|Math.min(255,color.r*260*s)|Math.min(255,color.g*254*s)<<8|Math.min(255,color.b*245*s)<<16
 }for(let j=y1;j<=y2;j++)for(let f=x1;f<=x2;f++){
 let r=((f-x)*k-(j-y)*l)/det,q=((j-y)*u-(f-x)*t)/det
 if(r<0||q<0||q+r>1)continue
 let offset=j*w+f,d=z+r*(verts[b+2]-z)+q*(verts[c+2]-z)
 if(d>=depth[offset])continue
 depth[offset]=d
 if(tex){let U=uv.array,aa=a/3*2,bb=b/3*2,cc=c/3*2
 let tx=(map.image.width-1)*(U[aa]*(1-r-q)+U[bb]*r+U[cc]*q),ty=(map.image.width-1)*(1-U[aa+1]*(1-r-q)-U[bb+1]*r-U[cc+1]*q)
 pixels[offset]=tex[(ty|0)*map.image.width+(tx|0)]}else pixels[offset]=rgb
 }
 }
 })
 ctx.putImageData(frame,0,0)
 }}
}
