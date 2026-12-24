// How many dots are drawn, so that the picture is as sharp as this device can keep up with.
// It starts with plenty. Of every sixty pictures it counts the late ones: with more than a few there are fewer dots
// from then on, with none a few more.
const FEW=640000,MOST=5200000
export function sharpness(){
 // `beat` is how often this screen asks for a picture, and `roof` a size that was too much, left alone for a minute.
 let dots=2200000,seen=0,late=0,sized=0,beat=17,last=0,before=99,roof=MOST
 return {
  get dots(){return dots},
  // For every picture the screen asks for, whether one is drawn or not. Some screens ask 120 times a second, a phone that saves its battery 30 times.
  // Two short gaps in a row count, not a single one: now and then two pictures are asked for almost at once. Anything slower than 30 is not the screen.
  tick(now){const gap=now-last;beat=Math.min(beat*1.0008,34,Math.max(6,gap,before));before=gap;last=now},
  // `took` is how long the last picture took, counted only while one follows straight on another. `all` is every dot of the window.
  // Tells whether there is a new size.
  judge(took,now,all){
   if(took>beat*1.4)late++
   if(++seen<60)return false
   const slow=late>7,smooth=!late,had=Math.min(dots,all);seen=late=0
   if(now-sized>60000)roof=MOST
   if(slow&&dots>FEW){roof=had*.95;dots=had*.72}
   else if(smooth&&now-sized>9000&&dots<Math.min(all,roof*.97))dots=Math.min(dots*1.3,roof)
   else return false
   sized=now;return true
  }
 }
}
