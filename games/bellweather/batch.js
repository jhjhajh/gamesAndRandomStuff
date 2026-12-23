// Keep the individual scene nodes for picking. Render their static surfaces in a
// single indexed mesh per moving or independently visible assembly.
// Anything marked `userData.own` can be shown and hidden alone, so it gets its own mesh.
export function batch(T,assemblies,skip){
 const roots=[...assemblies]
 for(const root of roots)root.traverse(o=>{if(o.userData.own&&!roots.includes(o))roots.push(o)})
 const material=new T.MeshLambertMaterial({vertexColors:true,flatShading:true})
 const boundaries=new Set([...roots,...skip])
 for(const root of roots){
  root.updateWorldMatrix(true,true)
  const inverse=root.matrixWorld.clone().invert(),p=[],colors=[],indices=[],normals=[],rgb=[]
  const v=new T.Vector3(),normal=new T.Vector3(),a=new T.Vector3(),b=new T.Vector3(),c=new T.Vector3()
  function visit(o){
   if(!o.visible||o!==root&&boundaries.has(o))return
   if(o.isMesh&&!o.material.map&&!o.material.transparent){
    const m=new T.Matrix4().multiplyMatrices(inverse,o.matrixWorld)
    const nm=new T.Matrix3().getNormalMatrix(m)
    const geom=o.geometry,base=p.length/3,tint=o.material.color
    const attr=geom.attributes.position
    for(let i=0;i<attr.count;i++){
     v.fromBufferAttribute(attr,i).applyMatrix4(m)
     p.push(v.x,v.y,v.z)
     normal.fromBufferAttribute(geom.attributes.normal,i).applyNormalMatrix(nm)
     normals.push(normal.x,normal.y,normal.z)
     const shade=.93+.07*Math.min(1,Math.max(-1,attr.getY(i)*2))
     colors.push(tint.r*shade,tint.g*shade,tint.b*shade)
    }
    const linear=tint.clone().convertLinearToSRGB()
    for(let i=0;i<(geom.index?.count||attr.count);i+=3){
     for(let j=i;j<i+3;j++)indices.push(base+(geom.index?geom.index.array[j]:j))
     let k=indices.length
     a.fromArray(p,3*indices[k-3]).applyMatrix4(root.matrixWorld)
     b.fromArray(p,3*indices[k-2]).applyMatrix4(root.matrixWorld)
     c.fromArray(p,3*indices[k-1]).applyMatrix4(root.matrixWorld)
     normal.crossVectors(b.sub(a),c.sub(a)).normalize()
     let d=-.47*normal.x+.78*normal.y+.42*normal.z
     let f=d<0?.68:d<.35?.84:1.01+.13*d
     rgb.push(0xff000000|Math.min(255,linear.r*264*f)|Math.min(255,linear.g*253*f)<<8|Math.min(255,linear.b*236*(f+.14*(1-d)))<<16)
    }
    // From here on only the merged copy is drawn. The tests check that nothing recolours the original.
    o.layers.set(1);o.userData.baked=o.material
    o.matrixAutoUpdate=false
   }
   o.children.forEach(visit)
  }
  visit(root)
  if(!indices.length)continue
  const g=new T.BufferGeometry()
  for(const [key,data] of [['position',p],['normal',normals],['color',colors]])g.setAttribute(key,new T.Float32BufferAttribute(data,3))
  g.setIndex(indices);g.userData.rgb=new Uint32Array(rgb)
  const proxy=new T.Mesh(g,material)
  proxy.castShadow=proxy.receiveShadow=true
  proxy.raycast=()=>{}
  root.add(proxy)
 }
}
