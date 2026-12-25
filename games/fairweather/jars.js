// The four jars from the sample cabinet, always in the same order: what their labels say, how they look in the corner of the screen,
// and what a thing says to some weather when it has nothing better to say.
import {stuff} from '../common/batch.js'
export const jars=[
 {name:'Rain',does:'Fills things. Puts things out.'},
 {name:'Snow',does:'Stops things.'},
 {name:'Wind',does:'Moves things, unless they are stuck.'},
 {name:'Sun',does:'Starts things. Undoes snow.'}
]
// A small glass with a cork, and in it the weather itself. What moves in there is told in style.css.
const inside=[
 '<path class="fog" d="M9 24q0-6 6-6q3-5 8-3q7-2 8 4q5 1 4 6q-1 3-5 3H13q-4 0-4-4Z"/><g class="drops"><path d="M14 31v4M20 30v4M26 32v4M31 30v4"/><path d="M17 38v4M23 37v4M29 38v4"/></g><path class="pool" d="M6 46q8-3 16 0t16 0v8H6Z"/>',
 '<g class="flakes"><circle cx="13" cy="20" r="1.5"/><circle cx="24" cy="17" r="1.8"/><circle cx="31" cy="24" r="1.4"/><circle cx="19" cy="28" r="1.7"/><circle cx="28" cy="33" r="1.5"/><circle cx="14" cy="36" r="1.4"/></g><path class="drift" d="M5 47q6-5 12-3q5-6 12-1q6-2 10 3v9H5Z"/>',
 '<g class="gusts"><path d="M8 24h17q5 0 5-4t-4-4q-3 0-3.500 3"/><path d="M7 32h24q5 0 5 4.500t-4.500 4.500q-3 0-3.500-3"/><path d="M9 40h11q4 0 4 3.500t-3.500 3.500"/></g><path class="leaf" d="M17 30q5-6 10-3q-2 6-10 3Z"/>',
 '<g class="rays"><path d="M22 18v-4M22 46v-4M8 32h4M36 32h-4M12 22l3 3M32 42l-3-3M12 42l3-3M32 22l-3 3"/></g><circle class="orb" cx="22" cy="32" r="8"/><path class="glint" d="M17.500 30a5 5 0 0 1 4-3.500"/>'
]
const GLASS='M12 10V13Q5 16 5 24V46Q5 53 12 53H32Q39 53 39 46V24Q39 16 32 13V10Z'
// Every one brings its own outline to cut the weather to shape. One that is hidden at the moment would cut everything away.
let drawn=0
export const jarIcon=(i,own='jar'+drawn++)=>'<svg class="glass" viewBox="0 0 44 58" aria-hidden="true"><clipPath id="'+own+'"><path d="'+GLASS+'"/></clipPath><path class="air" d="'+GLASS+'"/><g clip-path="url(#'+own+')">'+inside[i]+'</g><path class="rim" d="'+GLASS+'"/><path class="shine" d="M10 25q0-5 4-7M10 30v9"/><path class="cork" d="M13 3q0-1.500 1.500-1.500h15q1.500 0 1.500 1.500l-1 8H14Z"/><path class="grain" d="M15.500 5h5M23 7.500h5M17 9h3"/></svg>'

// What a thing is made of: what its poke is called after, whoever it is, or what its colour looks like.
const sounds={leaf:'tree',leaves:'tree',splash:'water',baa:'animal',knock:'wood',bell:'metal',plates:'glass',toy:'wood',cogs:'metal',horn:'metal',hum:'metal',weight:'metal',piano:'wood',radio:'wood'}
export function kindOf(o){
 for(let n=o;n;n=n.parent){
  const {who,kind,poke,laid,soft}=n.userData
  if(kind)return kind
  if(who)return who==='Mica'?'Mica':'person'
  if(poke){const k=poke.kind||sounds[poke.sound]||poke.sound;if(lines[k])return k}
  if(laid)return laid>2?'stone':'house'
  if(soft)return 'cloth'
 }
 const color=o?.material?.color;return color?[null,'wood','metal','stone'][stuff(color)]:null
}
export const lines={
 grass:['The grass drinks it.','It lies there for a moment and thinks better of it.','A parting, all the way to the path.','A dry patch, the size of a cat.'],
 tree:['It drips for longer than it rained.','A white hat.','A few leaves come down that were not needed.','Now it has a shadow.'],
 flowers:['They look up.','They shut.','They all look the other way.','They open, one after the other.'],
 water:['Rings. Then it closes over.','A skin of ice. It would hold a bird.','It gets goose pimples.','It steams a little.'],
 ice:['Smoother than before.','Now nobody can see where it is slippery.','Polished.','It groans and lets go.'],
 snow:['Slush. It sounds like somebody eating.','There was enough.','The top layer gets up and leaves.','A green hole with a crocus in it.'],
 sand:['It goes hard enough to write on.','The snow is surprised to be here.','It gets everywhere.','It was hot already.'],
 stone:['Darker. It will be a stone again in a minute.','The stone does not mind.','The wind goes round.','Warm. You could sit here.'],
 wood:['It swells and creaks.','Every plank has a white edge.','It whistles through a knothole.','It smells of boats.'],
 metal:['It ticks.','Better not lick it.','It hums one note.','Too hot to touch, for a moment.'],
 cloth:['Heavy.','It could stand up by itself.','It fills like a sail.','Dry. It smells of Sunday.'],
 paper:['The ink considers running.','Stiff as a board.','You catch it.','It curls at the corners.'],
 fire:['Psst.','It goes out, and then it is only a smell.','It lies down flat and gets up again.','You can no longer see it, but it is there.'],
 glass:['The world runs down it.','Ferns, in a second.','It rattles in its putty.','A patch of light, a long way off.'],
 house:['The gutter swallows twice.','It slides off the roof with a sigh.','A shutter says something.','Somebody opens a curtain and closes it again.'],
 animal:['It shakes itself. Now you are wet.','It looks at you.','All its hair goes one way.','It lies down in it.'],
 person:['A collar goes up. Nobody says anything.','That is one way to say hello.','A hand goes up to hold a hat that is not there.','“Oh,” says somebody. “Thank you.”'],
 Pip:['That was you.','It goes down the back of your neck.','Your coat has opinions.','Nice.'],
 Mica:['“I am waterproof,” says Mica. “It is regulation.”','Mica is twice the size and says nothing.','Mica is somewhere else for a moment.','Mica closes one eye.']
}
