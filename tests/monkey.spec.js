import {test,expect,seed,chapterOne} from './helpers.js'
import {J} from '../games/bellweather/chapters.js'

// Random play: taps, drags, keys and buttons from a fixed seed, so a failure
// replays exactly. The fixture fails on any uncaught error; here we also check
// that the save stays well formed and loads again after every burst.
const SEED=Number(process.env.MONKEY_SEED||20261220),STEPS=Number(process.env.MONKEY_STEPS||150)
const avoid=/Start again|Reset|Erase/i
// A game that has got as far as one of the later puzzles, standing in its room.
const upTo=id=>({room:J.locations[id],done:Object.fromEntries([...chapterOne,'register','dial',...J.ids.slice(0,J.ids.indexOf(id))].map(k=>[k,true])),dusk:true})
// A smaller canvas keeps each frame cheap, so many steps fit in the time.
test.use({viewport:{width:1024,height:640}})

for(const [name,state] of [
  ['new game',{room:0,done:{}}],
  ['late game',{room:7,done:Object.fromEntries(chapterOne.slice(0,9).map(k=>[k,true])),dusk:true,items:['Prism']}],
  ['tower',{room:8,done:Object.fromEntries(chapterOne.map(k=>[k,true])),dusk:true}],
  ['carriage',upTo('seats')],['bridge',upTo('weights')],['post office',upTo('sorting')],['mill',upTo('gears')],
  ['harbour',upTo('buoys')],['star dome',upTo('stars')],['clockworks',upTo('drum')],['square',upTo('lanterns')],
]){
  test('random play keeps the game sound · '+name,async({page,baseURL},info)=>{
    test.skip(info.project.name!=='laptop','one viewport is enough for random play')
    let r=SEED+name.length
    const rand=()=>((r=Math.imul(r^r>>>15,1|r)+0x6d2b79f5>>>0)%1e6)/1e6
    const pick=a=>a[Math.floor(rand()*a.length)]
    await seed(page,state)
    await page.goto(baseURL)
    const {width,height}=page.viewportSize()
    // Starting the whole game again is the one thing it must not do: there would be nothing left to check.
    const click=async(x,y)=>{
      const label=await page.evaluate(([x,y])=>document.elementFromPoint(x,y)?.closest('button')?.textContent||'',[x,y])
      if(!avoid.test(label))await page.mouse.click(x,y)
    }
    const checkSave=async step=>{
      await page.waitForFunction(()=>window.bellweather)
      const s=await page.evaluate(()=>JSON.parse(localStorage.getItem('bellweather-1')||'null'))
      expect(s,'save after step '+step).toBeTruthy()
      expect(s.done&&typeof s.done,'done map').toBe('object')
      expect(Array.isArray(s.items),'items list').toBe(true)
      expect(s.room>=0&&s.room<=18,'room '+s.room).toBe(true)
    }
    for(let step=0;step<STEPS;step++){
      const roll=rand()
      if(roll<.45){
        await click(width*(.1+.8*rand()),height*(.12+.76*rand()))
      }else if(roll<.55){
        const x=width*(.2+.6*rand()),y=height*(.3+.4*rand())
        await page.mouse.move(x,y);await page.mouse.down()
        await page.mouse.move(x+(rand()-.5)*400,y+(rand()-.5)*200,{steps:6});await page.mouse.up()
      }else if(roll<.65){
        await page.keyboard.press(pick(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Enter','Escape','q','e','l',' ']))
      }else{
        // The buttons can change between the look and the click, so now and then this does press "Start again".
        const buttons=await page.locator('button:visible').evaluateAll(b=>b.map((e,i)=>[i,e.textContent.trim()+' '+(e.getAttribute('aria-label')||'')])).catch(()=>[])
        const choices=buttons.filter(([,t])=>!avoid.test(t))
        if(choices.length){
          const [i]=pick(choices)
          await page.locator('button:visible').nth(i).click({timeout:600}).catch(()=>{})
        }
      }
      await page.waitForTimeout(40)
      if(step%40===39)await checkSave(step)
    }
    // The save the monkey left behind must load into a working scene.
    await page.reload()
    await expect.poll(()=>page.evaluate(()=>window.bellweather?.idle()),{timeout:30000}).toBe(true)
    await checkSave('reload')
    await expect(page.locator('h1')).not.toBeEmpty()
  })
}
