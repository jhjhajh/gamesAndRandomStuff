import {test,expect,seed,before} from './helpers.js'

// Random play: taps, drags, keys, buttons and weather from a fixed seed, so a failure replays exactly.
// The fixture fails on any uncaught error. Here we also check that the save stays well formed and loads again after every burst.
// With full motion a machine without a graphics card needs some seconds for every step, so there are fewer.
const SEED=Number(process.env.MONKEY_SEED||20261225),STEPS=Number(process.env.MONKEY_STEPS||(process.env.MOTION?40:150))
const avoid=/Start again|Reset|Erase|beginning/i
// A smaller canvas keeps each frame cheap, so many steps fit in the time.
test.use({viewport:{width:1024,height:640}})

for(const [name,state] of [
  ['new game',null],
  ['waiting room',{room:1,done:before('stand')}],
  ['rain garden',{room:2,done:before('boards')}],['greenhouse',{room:3,done:before('bells')}],
  ['snow hill',{room:4,done:before('guest')}],['tea hut',{room:5,done:before('star')}],
  ['windy ridge',{room:6,done:before('lee')}],['Needle',{room:7,done:before('bunting')}],
  ['sunny cove',{room:8,done:before('van')}],['meadow',{room:9,done:before('week')}],
  ['wheel room',{room:10,done:before('wheel')}],['forecast office',{room:11,done:before('both')}],
  ['after the end',{room:9,done:{...before('both'),both:true}}]
]){
  test('random play keeps the game sound · '+name,async({page},info)=>{
    test.skip(info.project.name!=='laptop','one viewport is enough for random play')
    let r=SEED+name.length
    const rand=()=>((r=Math.imul(r^r>>>15,1|r)+0x6d2b79f5>>>0)%1e6)/1e6
    const pick=a=>a[Math.floor(rand()*a.length)]
    if(state)await seed(page,state)
    // Hundreds of steps make thousands of pictures. A few of each place are enough here.
    await page.addInitScript(()=>{window.__EVERY__=20})
    await page.goto('')
    const {width,height}=page.viewportSize()
    // Starting the whole game again is the one thing it must not do: there would be nothing left to check.
    const click=async(x,y)=>{
      const label=await page.evaluate(([x,y])=>document.elementFromPoint(x,y)?.closest('button')?.textContent||'',[x,y])
      if(!avoid.test(label))await page.mouse.click(x,y)
    }
    const checkSave=async step=>{
      await page.waitForFunction(()=>window.fairweather)
      const s=await page.evaluate(()=>JSON.parse(localStorage.getItem('fairweather-1')||'null'))
      // A new game is saved with the first thing that happens in it.
      if(!s&&!state)return
      expect(s,'save after step '+step).toBeTruthy()
      expect(s.done&&typeof s.done,'done map').toBe('object')
      expect(s.room>=0&&s.room<12,'room '+s.room).toBe(true)
      for(const a of Object.values(s.pieces||{}))expect(a.every(n=>Number.isFinite(n)),'pieces '+a).toBe(true)
      if(state)for(const id in state.done)expect(s.done[id],id+' stays solved').toBe(true)
    }
    for(let step=0;step<STEPS;step++){
      const roll=rand()
      if(roll<.45){
        await click(width*(.1+.8*rand()),height*(.12+.76*rand()))
      }else if(roll<.55){
        const x=width*(.2+.6*rand()),y=height*(.3+.4*rand())
        await page.mouse.move(x,y);await page.mouse.down()
        await page.mouse.move(x+(rand()-.5)*400,y+(rand()-.5)*200,{steps:6});await page.mouse.up()
      }else if(roll<.72){
        await page.keyboard.press(pick(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Enter','Escape','q','e','l','v',' ','1','2','3','4']))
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
      if(step%20===19)await checkSave(step)
    }
    // The save the monkey left behind must load into a working scene.
    await page.reload()
    await expect.poll(()=>page.evaluate(()=>window.fairweather?.idle()),{timeout:30000}).toBe(true)
    await checkSave('reload')
    await expect(page.locator('h1')).not.toBeEmpty()
  })
}
