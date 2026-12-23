import {test,expect,driver} from './helpers.js'

test('mute interrupts scheduled notes, persists, and re-enables',async({page,baseURL},info)=>{
  // Watch the real Web Audio connections without reading game state.
  await page.addInitScript(()=>{
    const active=new Set(),{connect,disconnect}=AudioNode.prototype
    window.audioProbe={starts:0,active:0}
    AudioNode.prototype.connect=function(...args){
      const value=connect.apply(this,args)
      if(args[0] instanceof AudioDestinationNode){active.add(this);window.audioProbe.active=active.size;window.audioProbe.starts++}
      return value
    }
    AudioNode.prototype.disconnect=function(...args){
      const value=disconnect.apply(this,args)
      active.delete(this);window.audioProbe.active=active.size
      return value
    }
  })
  const g=driver(page,info)
  await page.goto(baseURL)
  await g.button('Explore the garden').click({timeout:30000})
  const probe=()=>page.evaluate(()=>window.audioProbe)
  await expect.poll(async()=>(await probe()).starts).toBeGreaterThan(0)
  await g.button('Mute sound').click()
  await expect(g.button('Enable sound')).toBeVisible()
  expect((await probe()).active).toBe(0)
  await page.reload()
  await g.button('Clue book').click()
  await g.button('Close').click()
  expect(await probe()).toEqual({starts:0,active:0})
  await g.button('Enable sound').click()
  await expect(g.button('Mute sound')).toBeVisible()
  expect((await probe()).starts).toBeGreaterThan(0)
})
