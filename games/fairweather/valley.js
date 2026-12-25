// The valley of Fairweather as numbers: where everything stands, how high the ground is there, and where which weather ends.
// Seen from above, x to the east and z to the south. One unit is about a metre. Whoever builds something asks here where it goes.
export const X0=-62,Z0=-84,SIZE=128
// The weathers, and the jars, always in this order. So do the four neighbours: garden, hill, ridge, cove.
export const RAIN=0,SNOW=1,WIND=2,SUN=3

// Where each place in the open air stands: x, height, z, and how far it reaches.
export const places={
 0:[0,7,30,11],     // the station
 2:[-37,1.6,3,19],  // the rain garden, from its gate up to the pumpkin
 4:[-31,11,-53,15], // the snow hill
 6:[29,13,-56,14],  // the windy ridge
 7:[58,14,-46,5],   // the Needle
 8:[37,2.6,8,15],   // the sunny cove
 9:[-6,3,-5,10]     // the meadow and the gate
}
// Where Pip stands when a story has moved there: x, z, which way Pip looks, about how high.
export const stops={0:[0,25,Math.PI,7],2:[-24,4,-1.6,2],4:[-21,-42,-2.4,9.5],6:[20.4,-48.6,2.5,10],7:[57,-45,-1.6,14],8:[25,1,1.2,3],9:[-6,1,Math.PI,3]}

// Single points: x, z, height of the ground there. Areas stand on their own middle.
export const spots={
 // the station, on a ledge high over the valley. The line comes out of a tunnel in the west and ends at the buffers
 tunnel:[-31,38,7],buffers:[14,38,7],platform:[-1,35.4,7],hall:[0,31,7],terrace:[0,24.6,7],edge:[0,20.8,7],stairs:[-11.5,22,7],
 // the meadow in the middle, where the table is laid
 table:[-6,-4,3],poleWest:[-11.2,-4,3],poleEast:[-.8,-4,3],
 // the Weather House on its mound: the hedge with its gate, the grating the house breathes through, the cellar steps
 house:[0,-20,6],gate:[-1.5,-10.8,4.6],shaft:[4,-13.6,5.8],cellar:[-4,-14.4,5.8],chimney:[0,-20,15],
 // the rain garden
 gardenGate:[-20.5,3,2.2],pond:[-36,7,1.5],stand:[-29.6,8,1.6],glass:[-47,-4,2],tilda:[-27,15,2.2],pumpkin:[-43.5,-15,6.5],sluice:[-30,-12.6,5],
 // the snow hill
 hut:[-31,-47,11],guest:[-23.5,-47,11],clearing:[-34,-56.5,12.5],top:[-40,-67,16],fir:[-41.2,-55.2,13],lake:[-8,-66,8],bridge:[15,-36.4,3.6],
 // the windy ridge
 lookout:[30,-57,13],mast:[37,-61,13.4],telescope:[25.4,-61,13],cards:[19.6,-52,10],line:[33,-51.6,13],cliff:[42.5,-54,13],needle:[58,-46,14],
 // the sunny cove
 poles:[29,7,3],van:[38,-1.5,1.8],cone:[33.6,4,3],beach:[46.5,11.5,.9],barrel:[40.5,12.4,.9],hives:[23.5,19,4]
}
// Five heaps of snow, and under one of them the bench. From the first one the big cone over the cove stands right on the chimney of the Weather House,
// and the Needle just to the right of the crooked fir. From none of the others.
export const heaps=[[-49,-55,13],[-45,-63.5,15],[-36.5,-68,15.4],[-24,-60.5,12.4],[-15.5,-51,9]]
// Dark slates between the ridge and the Needle: x, z, height. Warm air carries an umbrella `LIFT` above a slate that is warm, and for every step
// down it glides `FAR` steps on. So the second one, on the highest rock, cannot be entered from the ridge, and nothing else leads to the Needle.
export const LIFT=8.5,FAR=5.4
export const slates=[[47.5,-51,6],[54.5,-57.5,12],[46,-61.5,3.4],[51.6,-41.6,4.4],[45,-43.4,2.6]]
// What slides or rolls to the table, and which way it takes.
export const runs={
 ditch:[[-43.5,-15,6.5],[-38,-14.6,5.9],[-30,-12.6,5],[-22,-10.4,4.2],[-15.5,-7,3.4],[-12.6,-4.6,3.1]],
 spill:[[-30,-12.6,5],[-32.6,-7.5,3.4],[-34.2,-2,2.1],[-35,2,1.5]],
 bench:[[-49,-55,13],[-47,-46,11.6],[-41,-37,8.6],[-31,-28.5,5.6],[-20,-17.5,4],[-11.5,-8.6,3.2],[-7.6,-6.6,3]],
 van:[[38,-1.5,1.8],[32,-5.2,2.6],[22,-6.4,3],[10,-4.4,3],[2.4,-1,3],[-1.6,-1.4,3]]
}
// Level ground to build on: x, z, half its width and depth, height, and how far it takes to run out into the land round it.
export const pads=[
 [0,30.5,16,10,7,1.2],[-21.6,38,11.6,2.4,7,1.5],       // the ledge of the station and the line to the tunnel
 [-6,-4,7.5,5,3,4],                                // the meadow
 [0,-20,7.6,7.6,6,5],                              // the mound
 [-36,7,7.4,7,1.5,4],[-47,-4,4.6,3.8,2,3],[-27,15,3.4,3,2.2,3],[-43.5,-15,3,2.4,6.5,4], // the garden
 [-31,-47,4,3.4,11,2.4],[-23.5,-47,3.6,3.6,11,2.4],[-34,-56.5,6,5,12.5,1.6],                   // the hill
 [31,-58,8,5.5,13,4],[19.6,-52,4.6,4.6,10,3],      // the ridge
 [58,-46,2.6,2.6,14,.7],                           // the Needle
 [29,7,6.6,6.6,3,3],[46.5,11.5,5.6,5.6,.9,3],[23.5,19,3,2.6,4,3],[38,-1.5,2.4,1.6,1.8,3] // the cove
]
// The dry river: from the frozen lake over the frozen fall to the sea. x, z, height of its bed, half its width.
export const river=[[-8,-60,7.6,2.4],[-6.6,-56,4.2,2],[-3,-50,3,2],[4,-43.5,2.4,2.2],[15,-36.4,1.8,2.4],[27,-30.5,1.2,2.6],[39,-27,.4,3.2],[50,-25,-1,5]]
// Paths: width, then the points.
export const paths=[
 [2,-11.5,22,-12.6,16.5,-9,11.5,-6.4,5,-6,1],            // from the station down to the meadow
 [1.8,-9.6,-1,-15,2.2,-20.5,3,-25.5,5.4,-29,8],          // to the garden
 [1.5,-29,8,-30.6,1,-36,-2.4,-43.4,-4],                  // to the greenhouse
 [1.1,-30.6,1,-30.7,-4,-29.4,-9.4,-28.8,-12.4,-30.4,-15,-37,-17.2,-42.6,-18.2], // up to the sluice, over the ditch and along it to the pumpkin
 [1.8,-9,-7.6,-12.6,-14,-13.4,-22,-15.4,-32,-20.6,-40.6,-25.4,-43.4,-28.6,-43.6], // round the mound and up the hill
 [1.4,-28.6,-43.6,-27,-50,-30,-54,-34,-56.5],
 [1.8,-1.6,-9.4,8,-11,13.4,-17,13.8,-26,15,-36.4,17,-43,18.6,-47.4],  // round the other side, over the footbridge and up the ridge
 [1.5,18.6,-47.4,24.6,-49.6,27.4,-54],
 [2,-2.4,-1.6,8,-3,18,-3.6,24,.4,27,3.4],                // to the cove
 [1.4,33,10,37,12.2,38.8,12.5],[1.3,25.9,13.2,24.6,16.4],
 [1.6,-1.8,-8.4,-1.5,-10.8,0,-13]                        // through the gate
]
// Where each weather ends, as a line round it. Between them there is none at all.
export const regions=[
 [-19.5,-15,-24,-20,-44,-22,-70,-20,-70,24,-34,27,-21,24,-18.5,6],
 [-12,-46,-15,-37,-24,-32.5,-40,-31,-70,-33,-70,-92,-2,-92,-1,-60,-9,-54],
 [11.5,-44,16,-41,30,-38,44,-37,56,-33,70,-36,70,-92,10,-92,9,-56],
 [18.5,-9,30,-14,48,-16,70,-14,70,34,40,33,20,27,17.5,8]
]

// ── The shape of the land between all that ──
// The broad lie of the land as points it goes through: x, z, height, x, z, height … It is drawn through them like a sheet of rubber.
export const lie=[
 // under the ledge, the meadow and the ring round the mound
 0,15.5,3.7,-13,14,3.5,13,14,3.7,-6,-4,3,3,4,2.9,-14,-1,3.2,-11,-12,3.5,11,-11,3.5,13,-22,3.7,-12,-25,4,0,-32,4,8,-31,3.7,15,-2,2.9,19,5,3.6,13,7,4.3,-17,9,4.1,
 // behind the station
 0,46,12,-22,46,15,24,42,11,-40,40,17,-56,36,19,20,27,5,-20,27,4.4,30,34,8.4,-32,30,8,
 // the rain garden
 -36,7,2,-47,-4,2.2,-27,15,2.3,-20.5,3,2.4,-36,20,3.4,-47,14,3.8,-58,18,10,-58,2,9.5,-57,-12,11,-43.5,-15,6.4,-30,-12.6,4.9,-38,-9,4.2,-22,-10.4,4.1,-24,-3,2.7,-46,27,8,
 // the snow hill
 -31,-47,10.8,-23.5,-47,10.8,-34,-56.5,12.4,-40,-67,16,-49,-55,13,-45,-63.5,15,-36.5,-68,15.4,-24,-60.5,12.3,-15.5,-51,9,-31,-28.5,5.7,-41,-37,8.6,-20,-34,6,-46,-26,8.4,
 -58,-30,15,-59,-48,20,-60,-66,28,-48,-78,28,-36,-81,27,-24,-79,20,-24,-72,13.8,-14,-40,6.2,-51,-42,12,
 // the lake, the gorge and what is behind them
 -8,-66,8.4,-8,-79,15,-16,-64,10,0,-68,9.4,2,-80,16,6,-60,9,9,-70,10,-12,-58,9.4,3,-54,7.6,-6,-46,6,8,-46,6.6,
 // the ridge
 19.6,-52,9.8,22,-43,6.6,32,-57,10.6,32,-43,6.4,14,-41,5,13,-50,8,40,-43,5.4,17,-62,10.6,26,-69,9,24,-36,3.7,36,-34,2.4,43,-32,1.6,20,-28,3.4,31,-24,2.4,
 // the sunny cove
 29,7,3,38,-1.5,1.9,23.5,19,4.1,46.5,11.5,1,38,17,2.6,30,-9,2.7,42,-9,2,34,27,5.4,46,25,4.6,54,34,9,42,38,10,60,44,11,46,-18,1.4,20,-6,2.9
]
// Raised ground with a steep edge: height, how soft the edge is, then the outline.
export const mesas=[
 [7,1,-18,21.4,-9,20.6,0,20.4,10,20.7,17.5,22.4,18.8,30,18,41,17,52,-38,52,-34,40.6,-24,35,-18.4,33],
 [13,1,20.4,-64,26,-66.6,34,-67.4,41,-66.6,43.8,-61.6,44,-55,43.6,-49.6,40,-47,33.4,-46.6,27.4,-48.2,24,-51,21.8,-55.4]
]
// Where the land meets the sea, from the south to the north: x, z, and how steeply it comes down there, from 0 for a beach to 1 for a cliff.
export const coast=[
 [70,50,1],[63,38,1],[57.5,30,.9],[54,24,.5],[54.6,17,.05],[55.6,10,0],[54.6,3,0],[52.6,-4,.25],[51,-10,.6],[52,-16,.6],[49.4,-21,.2],[48,-25,0],[48,-30,0],[46.6,-35,.15],[47.4,-39,.3],
 [49.6,-43.5,0],[51,-48,0],[51.4,-52.6,0],[50.4,-57,.1],[49.6,-62,.1],[47,-66.4,.4],[41,-70,1],[33,-72,1],[25,-73,1],[17,-75,1],[12,-80,1],[9,-90,1]
]
// Rocks that stand by themselves, with a flat top: x, z, height, half their width up there.
export const rocks=[[58,-46,14,3.1],[47.5,-51,6,1.7],[54.5,-57.5,12,2],[46,-61.5,3.4,1.8],[51.6,-41.6,4.4,1.7],[45,-43.4,2.6,1.6]]
// The hole in the thin rock on the Needle: its middle.
export const eye=[60.7,-48,21.6]
// Rock that stands up out of the land: x, z, how high, how wide, which way its long side runs, and how far it hangs over. A broken comb along the ridge, and what looks out of the snow.
export const crags=[
 [17.4,-64.6,4.2,1.5,1.2,-.16],[21.4,-66.8,7,1.9,1.35,-.2],[26.2,-68,4.6,1.6,1.5,-.22],[30.6,-68.2,9.4,2.2,1.4,-.2],[35.6,-68,5.4,1.7,1.6,-.24],[39.8,-66.6,7.2,1.8,1.75,-.2],
 [-46.5,-70.4,6,2.4,.5,.1],[-51.4,-66.6,7.4,2.6,.8,.12],[-41,-73.4,8.6,2.8,1.3,.08],[-33.4,-73,6.4,2.4,1.7,.1],[-27.4,-69.4,4,1.7,1.1,.1],[-39.4,-49.6,3,1.5,2.2,.1],[-19.4,-61.4,3.6,1.6,.6,.12],[-52.8,-48.6,5.2,2,1.2,.1]
]
// Water that stands: middle, half its width and depth, how high its surface is and how deep it gets. First the pond, then the frozen lake.
// The third is the bay of the pond that has come right up to the greenhouse. It was not a pond then.
export const pools=[[-36,7,5.8,5.3,1.4,.8],[-8,-66,6.6,5.2,7.9,.9],[-41.5,1.5,3.1,3.1,1.4,.55]]
// What has to stay free of plants: x, z, how far. First the rain garden. Something of its own stands there, or one has to see over it.
export const kept=[[-26,2,3.4],[-30,3.4,3.6],[-31.6,8,2.6],[-24.6,7.4,2],[-27.6,9.8,2.4],[-28.6,-3.4,3.4],[-32,-1,2.4],[-36.6,-6.6,4.4],[-41,-1,3.6],[-45,-1,3],[-27,11.6,3.6],[-31.6,14.6,2.2],[-38,-15,3.4],[-33,-13.6,3.2],[-27.6,-12,3.4],[-22,-10,3.2],[-17,-8,3],[-43.6,-18.4,3],[-20.6,-3,2.2],[-20.4,8,2],
 // and the windy ridge: the terrace, the wall of the first hut, the lookout, the way up, the mast with room to read its flags, the telescope, the line and the gangway
 [19.6,-52,4.7],[16.6,-57.6,2.6],[30,-57,2.7],[27.4,-54.6,2.2],[25,-51.4,1.6],[36.4,-61.4,2.8],[34.4,-65,2.4],[25,-61,1.7],[22.4,-61,1.4],[33,-52,2.4],[39.4,-54,1.8],
 // Bruno's mast, and what lies between it and the telescope on the ridge
 [-27.4,-51.4,2.8],[-23,-52.2,2.6],[-18.6,-53,2.4],[-14.4,-53.8,2.2]]
// The stairs from the station down to the meadow: from the top step to the foot, x, z, height.
export const stairs=[[-11.55,21.6,7],[-12.7,15.8,3.5]]
// Where the path climbs on to the footbridge, on both sides, and off it again.
export const ramps=[[[13.3,-27.6,3.3],[14.05,-31.4,3.6],[14.25,-32.6,3.6]],[[15.72,-40.1,3.6],[16.1,-41.8,4.7],[16.8,-43.4,6]]]
// The mountains all round, outside the square that can be walked on: x, z, height, how wide. The nearest are the two peaks over the snow hill.
export const peaks=[
 // the two over the snow hill, a saddle between them, and their shoulders
 [-52,-122,62,46],[-18,-126,40,38],[-88,-104,40,44],[-60,-96,28,26],[-34,-104,27,22],[4,-122,26,30],
 // west and south
 [-114,-56,38,46],[-100,-14,30,36],[-112,24,42,44],[-90,62,30,38],[-50,88,34,40],[-8,98,26,36],[36,96,24,34],[72,104,20,30],
 [-190,-130,78,84],[-186,-30,60,70],[-176,70,62,72],[-120,-190,72,74],[-20,-206,54,60],[-84,166,56,70],[30,186,46,66],
 [-300,-70,96,110],[-210,-270,110,130],[-66,-330,84,110],[-270,140,90,110],[-50,290,80,110],[120,280,60,100]
]
// Where the coast goes on beyond the square, before the first of its points and after the last.
export const shores=[[[230,330,1],[140,190,1],[98,98,1]],[[4,-108,1],[14,-146,1],[2,-200,1],[36,-330,1]]]
// What people have put up between the places. The twins' signs: x, z, which way they look, what Una wrote, what Ivo wrote below.
export const signs=[
 [11.5,-28.7,.35,'NO SWIMMING.','No water.'],[-14.3,-34.4,.25,'SLIPPERY WHEN FROZEN.','Quicker, too.'],[18.2,-40.2,-.2,'HOLD ON TO YOUR HAT.','Let it see the world.'],[15.6,-7.7,-1.25,'KEEP TO THE SHADE.','What shade?']
]
// The signpost where the ways part, and street lamps.
export const post=[-7.7,9.4]
export const lamps=[[-14.2,14.6],[-4.7,6.4],[-15.9,-.4],[-15.2,-12.6],[-18.4,-28.4],[8.4,-13.2],[12.1,-22],[17.4,-34.2],[6.6,-5],[17.8,-1.4],[-22.3,1.2],[-32.6,-14.7],[-39.4,-5.9],[-25.4,-39.6]]
// Fences, each a line of points.
export const fences=[
 [[-11.9,2.6],[-14.6,4.6],[-17,5.8]],[[5.8,-.3],[9.6,-1.1],[14.8,-1.7]],[[11.2,-30.6],[7.4,-32.6],[3,-36.4],[-.6,-41.6]],[[16.5,-29.8],[21,-27.6],[26.4,-26.4],[32,-25]],[[-19.6,-35.2],[-22.7,-39.4],[-26.9,-41.7]],[[-1,14.6],[4.4,14.9],[9.6,14.2]]
]
// A boat that somebody has left in the river bed: x, z, which way it points.
export const boat=[25.2,-31.2,.5]
