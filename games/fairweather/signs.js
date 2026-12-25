// The signs of the valley. Four weathers: drop, flake, whirl, sun. Four places: a leaf for the garden, a fir for the hill, a flag for the ridge, a wave for the cove.
// They are drawn in a 24 by 24 box and look the same on the house, on the discs, on the board and on paper.
const {sin,cos,min,PI:pi}=Math,at=(a,r)=>(12+r*sin(a)).toFixed(1)+' '+(12-r*cos(a)).toFixed(1),round=(n,f)=>Array.from({length:n},(_,i)=>f(i,i/n*2*pi)).join('')
// Each is a list of outlines: how wide the pen is, or 0 for a shape that is filled in.
const weather=[
 [[0,'M12 1.500C15.600 6.800 19.200 11 19.200 15.300a7.200 7.200 0 0 1-14.400 0C4.800 11 8.400 6.800 12 1.500Z']],
 [[2,round(6,(_,a)=>'M12 12L'+at(a,10.4)+'M'+at(a-.34,8.9)+'L'+at(a,5.8)+'L'+at(a+.34,8.9))]],
 [[2.7,round(34,i=>(i?'L':'M')+at(i*.4+1.9,.6+i*.285))]],
 [[0,'M12 6.600a5.400 5.400 0 1 0 .01 0Z'],[2.7,round(8,(_,a)=>'M'+at(a,8.2)+'L'+at(a,10.6))]]
]
const place=[
 [[0,'M3 21C1.500 9 9 2.500 21.500 2.500C22 15 15 22.500 3 21Z']],
 [[0,'M12 1L17.500 8.500H15L20 14.800H16.800L22 21H13.600V23.600H10.400V21H2L7.200 14.800H4L9 8.500H6.500Z']],
 [[2.4,'M5 23V2'],[0,'M5 2.500L22 8L5 13.500Z']],
 [[2.8,'M2 9q3.300-5.500 6.700 0t6.700 0t6.700 0M2 16.500q3.300-5.500 6.700 0t6.700 0t6.700 0']]
]
// What a weather stands on, and what it is drawn with. Then the colour of each place.
export const ground=['#3d74ad','#e6eff6','#6d9f86','#f4bd3a'],pen=['#ffffff','#4584bb','#ffffff','#b8461a'],ink=['#5c8c35','#1f5e5c','#c43f2b','#1d8ca6']
const draw=list=>(c,i,x,y,s,color)=>{
 c.save();c.translate(x,y);c.scale(s/24*min(1,1/c.shape),s/24*min(1,c.shape));c.translate(-12,-12);c.lineCap=c.lineJoin='round';c.fillStyle=c.strokeStyle=color
 for(const [w,d] of list[i]){const p=new Path2D(d);if(w){c.lineWidth=w;c.stroke(p)}else c.fill(p)}
 c.restore()
}
export const weatherSign=draw(weather),placeSign=draw(place)
export const glyphs=[weather,place].map(list=>(i,color)=>'<svg class="glyph" viewBox="0 0 24 24" aria-hidden="true" style="fill:none;stroke-linecap:round;stroke-linejoin:round">'+list[i].map(([w,d])=>'<path d="'+d+'" '+(w?'stroke="'+color+'" stroke-width="'+w+'"':'fill="'+color+'"')+'/>').join('')+'</svg>')
