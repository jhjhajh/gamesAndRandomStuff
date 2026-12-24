import {test,expect,driver,patience} from './helpers.js'
import {solutions as S} from '../games/bellweather/puzzles.js'

// A full playthrough through the visible interface. Puzzle parts are tapped where
// the scene says they are, so camera or layout changes don't break the route.
test('Chapter I and the secret ending',async({page,baseURL},info)=>{
  const g=driver(page,info)
  const {press,hit,tiles,button,status}=g
  const walk=async room=>{await press(room);await expect(page.locator('h1')).toHaveText(room)}
  const clue=name=>g.read(name)
  const start=async name=>{
    await g.open(name)
    expect((await g.where()).view).not.toBe('')
    await expect(g.note.locator('.instruction')).toBeVisible()
    await expect(g.note.locator('.missing10'),'every clue for this puzzle was found').toHaveCount(0)
  }
  const solved=async(n,reward)=>{
    await expect(page.locator('#tracker')).toHaveAttribute('aria-label',new RegExp(n+' of 9'))
    await expect(page.locator('#back')).toBeHidden()
    await expect(page.locator('#note .prize')).toContainText(reward)
    await g.idle()
  }

  await page.goto(baseURL)
  await button('Explore the garden').waitFor({timeout:30000*patience})
  await press('Explore the garden')
  await press('Mute sound')
  await page.reload()
  await g.idle()
  await expect(button('Enable sound')).toBeVisible()

  await clue('House sign')
  await clue('Roof tiles')

  await start('Postbox')
  await tiles(3,3);await press('Undo');await press('Undo')
  await tiles(...S.mail);await solved(1,'House key')
  await g.capture('Key reward')

  // The turn buttons are new in here. They blink until one has been used.
  await walk('Entrance hall');await expect(page.locator('body')).toHaveClass(/coach/)
  await press('Rotate left');await expect(page.locator('body')).not.toHaveClass(/coach/)
  await walk('Living room')
  await clue('Armchair');await walk('Entrance hall')
  await start('Family album')
  await tiles(...S.photos);await solved(2,'Reel')

  await walk('Kitchen');await clue('Stove');await start('Sink')
  // Each joint turns until the water path snakes through all fifteen.
  for(const [i,n] of S.pipeTurns.entries())for(let k=0;k<n;k++)await tiles(i)
  await expect(status()).toContainText('Check the pressure')
  await tiles(...S.valves.map(n=>15+n));await solved(3,'Winder')

  await walk('Bedroom');await clue('Pillow');await start('Music box')
  await hit('Winder');await hit('tile5')
  await tiles(S.music[0])
  // The lid opens and shuts under the finger, and the notes played so far are kept.
  await hit('lid');await expect(status()).toContainText('The lid is closed')
  await hit('lid')
  expect(await g.save()).toMatchObject({lidClosed:false,pieces:{music:[S.music[0]]}})
  await tiles(...S.music.slice(1));await solved(4,'Prism')

  await walk('Entrance hall');await walk('Living room')
  await start('Railway')
  await tiles(...S.train);await solved(5,'Bulb')

  await walk('Study');await start('Mirror')
  await hit('Prism')
  await tiles(...S.light);await solved(6,'Illuminated ledger')
  await start('Desk')
  await tiles(...S.drawers);await solved(7,'Belt')

  await walk('Entrance hall');await walk('Bedroom');await walk('Attic')
  await clue('Film crates');await start('Projector')
  await hit('Reel');await hit('Bulb')
  // The bag works as well as the socket.
  await press('Belt')
  await tiles(6);await expect(status()).toContainText('Thread all six')
  await tiles(7);await tiles(...S.film)
  await tiles(6)
  // The camera turns to the wall behind it, where the film is showing.
  await expect(page.locator('#note .prize')).toContainText('The workshop is open')
  await g.out();expect((await g.where()).focus).toBe('film')
  await g.capture('Wall projection');await press('Back')

  await walk('Study');await walk('Workshop');await start('Model town')
  await tiles(...S.dusk);await expect(status()).toContainText('That is dusk')
  await tiles(...S.dawn)
  await press('Listen closer');await press('Turn the cylinder')
  await expect(page.locator('dialog h2')).toHaveText('Chapter I complete')
  await expect(page.locator('body')).toHaveClass(/dusk/)
  await g.capture('Chapter complete')

  await press(/seventh delivery/);await press('Try the postbox')
  await tiles(...S.secret)
  await expect(page.locator('dialog h2')).toHaveText('The eighth postcard')
  await g.capture('Secret ending')
  await press('Keep exploring')

  await press('Menu');await press('Chapter progress')
  await expect(page.locator('.row',{hasText:'A Letter for Nobody'})).toContainText('Finished')
  await press('Close');await press('Menu');await press('Start again')
  // Starting over reloads the page, so don't wait on the old scene.
  await g.click(button('Start again'))
  await expect(button('Explore the garden')).toBeVisible()
  await press('Explore the garden')
  await expect(page.locator('#tracker')).toHaveAttribute('aria-label',/0 of 9/)
})
