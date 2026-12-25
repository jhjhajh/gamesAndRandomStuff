// The valley of Fairweather as numbers: where everything stands, how high the ground is there, and where which weather ends.
// Seen from above, x to the east and z to the south. One unit is about a metre. Whoever builds something asks here where it goes.
export const X0=-62,Z0=-84,SIZE=128
// The weathers, and the jars, always in this order. So do the four neighbours: garden, hill, ridge, cove.
export const RAIN=0,SNOW=1,WIND=2,SUN=3

// Where each place in the open air stands: x, height, z, and how far it reaches.
export const places={
 0:[0,7,30,11],     // the station
 2:[-37,1.6,3,15],  // the rain garden
 4:[-31,11,-53,15], // the snow hill
 6:[29,13,-56,14],  // the windy ridge
 7:[58,14,-46,5],   // the Needle
 8:[37,2.6,8,15],   // the sunny cove
 9:[-6,3,-5,10]     // the meadow and the gate
}
// Where Pip stands when a story has moved there: x, z, which way Pip looks, about how high.
export const stops={0:[0,25,Math.PI,7],2:[-24,4,-1.6,2],4:[-21,-42,-2.4,9.5],6:[23,-46,.6,10],7:[57,-45,-1.6,14],8:[25,1,1.2,3],9:[-6,1,Math.PI,3]}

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
 poles:[29,7,3],van:[38,-1.5,1.8],cone:[33.6,4,3],beach:[46.5,11.5,.9],barrel:[40.6,12.4,1.2],hives:[23.5,19,4]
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
 [0,30.5,16,10,7,5],[-24,38,14,2.4,7,4],           // the ledge of the station and the line to the tunnel
 [-6,-4,7.5,5,3,4],                                // the meadow
 [0,-20,7.6,7.6,6,5],                              // the mound
 [-36,7,7.4,7,1.5,4],[-47,-4,4.6,3.8,2,3],[-27,15,3.4,3,2.2,3],[-43.5,-15,3,2.4,6.5,4], // the garden
 [-31,-47,4,3.4,11,3],[-23.5,-47,3.6,3.6,11,3],[-34,-56.5,6,5,12.5,3],                   // the hill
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
 [1.8,-9,-7.6,-12.6,-14,-13.4,-22,-15.4,-32,-20.6,-40.6,-25.4,-43.4,-28.6,-43.6], // round the mound and up the hill
 [1.4,-28.6,-43.6,-27,-50,-30,-54,-34,-56.5],
 [1.8,-1.6,-9.4,8,-11,13.4,-17,13.8,-26,15,-36.4,17,-43,18.6,-47.4],  // round the other side, over the footbridge and up the ridge
 [1.5,18.6,-47.4,24.6,-49.6,27.4,-54],
 [2,-2.4,-1.6,8,-3,18,-3.6,24,.4,27,3.4],                // to the cove
 [1.4,33,10,38,12.4,41,12.2],[1.3,26.4,12,24.6,16.4],
 [1.6,-1.8,-8.4,-1.5,-10.8,0,-13]                        // through the gate
]
// Where each weather ends, as a line round it. Between them there is none at all.
export const regions=[
 [-19.5,-15,-24,-20,-44,-22,-60,-20,-60,24,-34,27,-21,24,-18.5,6],
 [-12,-46,-15,-37,-24,-32.5,-40,-31,-60,-33,-60,-82,-2,-82,-1,-60,-9,-54],
 [11.5,-44,16,-41,30,-38,44,-37,56,-33,64,-36,64,-82,10,-82,9,-56],
 [18.5,-9,30,-14,48,-16,64,-14,64,34,40,33,20,27,17.5,8]
]
