// Keep the individual scene nodes for picking. Render their static surfaces in a
// single indexed mesh per moving or independently visible assembly.
// Anything marked `userData.own` can be shown and hidden alone, so it gets its own mesh.
export function batch(T,assemblies,skip){
 const roots=[...assemblies]
 for(const root of roots)root.traverse(o=>{if(o.userData.own&&!roots.includes(o))roots.push(o)})
 const material=new T.MeshLambertMaterial({vertexColors:true})
 const boundaries=new Set([...roots,...skip])
 for(const root of roots){
  root.updateWorldMatrix(true,true)
  const inverse=root.matrixWorld.clone().invert(),m=new T.Matrix4,v=new T.Vector3,p=[],colors=[],indices=[]
  function visit(o){
   // What is hidden now, a lantern before its evening say, is merged all the same: it moves as one piece later on.
   if(o!==root&&(!o.visible||boundaries.has(o)))return
   if(o.isMesh&&!o.material.map&&!o.material.transparent){
    m.multiplyMatrices(inverse,o.matrixWorld)
    const {position}=o.geometry.attributes,{index}=o.geometry,base=p.length/3,tint=o.material.color
    for(let i=0;i<position.count;i++){
     v.fromBufferAttribute(position,i).applyMatrix4(m)
     p.push(v.x,v.y,v.z)
     const shade=.93+.07*Math.min(1,Math.max(-1,position.getY(i)*2))
     colors.push(tint.r*shade,tint.g*shade,tint.b*shade)
    }
    for(let i=0;i<(index||position).count;i++)indices.push(base+(index?index.array[i]:i))
    // From here on only the merged copy is drawn. The tests check that nothing recolours the original.
    o.layers.set(1);o.userData.baked=o.material
    o.matrixAutoUpdate=false
   }
   o.children.forEach(visit)
  }
  visit(root)
  // What has been merged, and every group with nothing else in it, need not be looked at again to draw the picture.
  const rest=o=>{const quiet=!!o.userData.baked||!o.isMesh&&!!o.children.length&&!boundaries.has(o);let all=true;for(const c of o.children)all=rest(c)&&all;return o.asleep=quiet&&all}
  for(const o of root.children)rest(o)
  if(!indices.length)continue
  const g=new T.BufferGeometry(p,null,indices);g.setAttribute('color',new T.Float32BufferAttribute(colors,3))
  const proxy=new T.Mesh(g,material)
  proxy.castShadow=proxy.receiveShadow=true
  proxy.raycast=()=>{}
  root.add(proxy)
 }
}
