import {test,expect,driver} from './helpers.js'
import {solutions as S} from '../games/bellweather/puzzles.js'

// A full playthrough through the visible interface. Puzzle parts are tapped where
// the scene says they are, so camera or layout changes don't break the route.
test('Chapter I and the secret ending',async({page,baseURL},info)=>{
  const g=driver(page,info)
  const {press,hit,tiles,button,status}=g
  const turn=async()=>{await press('Rotate right');await press('Rotate right')}
  const walk=async room=>{
    if(!await button(room).isVisible())await turn()
    await press(room)
    await expect(page.locator('h1')).toHaveText(room)
  }
  const action=async()=>{await g.click(page.locator('#action'));await g.idle()}
  const clue=async name=>{
    await press(name);await action()
    await expect(page.locator('dialog')).toBeVisible()
    await press('Close');await press('Room')
  }
  const start=async name=>{
    await press(name);await action()
    expect((await g.where()).view).not.toBe('')
    await press('Journal')
    await expect(page.locator('dialog .instruction')).toBeVisible()
    await expect(page.locator('dialog .missing10'),'every clue for this puzzle was found').toHaveCount(0)
    await press('Continue')
  }
  const solved=async(n,reward)=>{
    await expect(page.locator('#tracker')).toHaveAttribute('aria-label',new RegExp(n+' of 9'))
    await expect(page.locator('#back')).toBeHidden()
    await expect(page.locator('#message.reward')).toContainText(reward)
    await g.idle()
  }

  await page.goto(baseURL)
  await button('Explore the garden').waitFor({timeout:30000})
  await press('Explore the garden')
  await expect(page.locator('body')).toHaveClass(/coach/)
  await press('Mute sound')
  await page.reload()
  await g.idle()
  await expect(button('Enable sound')).toBeVisible()

  await clue('House sign');await turn()
  await expect(page.locator('body')).not.toHaveClass(/coach/)
  await clue('Roof tiles');await turn()

  await start('Postbox')
  await tiles(3,3);await press('Undo');await press('Undo')
  await tiles(...S.mail);await solved(1,'House key')
  await g.capture('Key reward')

  await press('House key');await walk('Entrance hall');await walk('Living room')
  await clue('Armchair');await walk('Entrance hall')
  await start('Family album')
  await tiles(...S.photos);await solved(2,'Reel')

  await walk('Kitchen');await clue('Stove');await start('Sink')
  // Each joint turns until the water path snakes through all fifteen.
  for(const [i,n] of S.pipeTurns.entries())for(let k=0;k<n;k++)await tiles(i)
  await expect(status()).toContainText('Check the pressure')
  await tiles(...S.valves.map(n=>15+n));await solved(3,'Winder')

  await walk('Bedroom');await clue('Pillow');await start('Music box')
  await press('Winder');await hit('Winder');await hit('tile5')
  await tiles(S.music[0])
  await hit('lid');await expect(button('Open lid')).toBeVisible()
  await press('Open lid');await press('Close lid')
  await hit('lid');await expect(button('Close lid')).toBeVisible()
  await tiles(...S.music.slice(1));await solved(4,'Prism')

  await walk('Entrance hall');await walk('Living room')
  await start('Railway')
  await tiles(...S.train);await solved(5,'Bulb')

  await walk('Study');await start('Mirror')
  await press('Prism');await hit('Prism')
  await tiles(...S.light);await solved(6,'Illuminated ledger')
  await start('Desk')
  await tiles(...S.drawers);await solved(7,'Belt')

  await walk('Entrance hall');await walk('Bedroom');await walk('Attic')
  await clue('Film crates');await start('Projector')
  await press('Reel');await hit('Reel')
  await press('Bulb');await hit('Bulb')
  await press('Belt');await hit('Belt')
  await tiles(6);await expect(status()).toContainText('Thread all six')
  await tiles(7);await tiles(...S.film)
  await tiles(6);await solved(8,'The workshop is open')
  await press('Projector, done')
  await g.capture('Wall projection');await press('Room')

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
  await press('Return');await press('Menu');await press('Start again')
  // Starting over reloads the page, so don't wait on the old scene.
  await g.click(button('Start again'))
  await expect(button('Explore the garden')).toBeVisible()
  await press('Explore the garden')
  await expect(page.locator('#tracker')).toHaveAttribute('aria-label',/0 of 9/)
})
