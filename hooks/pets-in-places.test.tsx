import { expect, test } from 'claude-code/testing'

import { CAST, titleOf } from './pets/cast'
import disco from './pets/disco.mjs'
import kaku from './pets/kaku.mjs'
import momo from './pets/momo.mjs'
import { board, hull, mast, over, tint, weather, weatherIn } from './pets/place'
import type { Art } from './pets/player.mjs'
import { boxes } from './pets/player.mjs'
import { shootPet } from './pets/reel'
import { BAND, open } from './pets/trial'
import { FLOOR, act, createWalker, reachOf, shotOf, step } from './pets/walk'
import wizard from './pets/wizard.mjs'
import { SCENES } from './scenes'
import { NAMES } from './when'
import type { Look } from './worlds/stage.mjs'

const ARTS: Record<string, Art> = { momo, disco, kaku, wizard }
const WEATHERS = [['day', 'clear'], ['night', 'storm'], ['evening', 'clear'], ['day', 'rain']] as const

for (const id of CAST) {
  const art = ARTS[id] as Art
  const name = titleOf(id)
  for (const part of [0, 3, 6])
  test(`${name} is drawn live in the ${NAMES.slice(part, part + 3).join(', ')}`, async ($, on) => {
    const { say } = await open($, on)
    await say(`pet ${name}`)
    const ui = await $.ui.mount(BAND)
    for (const [i, place] of NAMES.slice(part, part + 3).entries()) {
      const [time, wx] = WEATHERS[(i + part) % 4] as (typeof WEATHERS)[number]
      await say(`place ${place} time ${time} weather ${wx}`)
      await ui.advance(100)
      expect(await ui.find({ type: 'Client', key: id })).toBeDefined()
      expect(await ui.find({ type: 'Client', key: 'scenery-0-2' })).toBeDefined()
      expect(await ui.find({ type: 'Client', key: 'weather-1-2' })).toBeDefined()
    }
    await ui.unmount()
  })
  for (const [i, place] of NAMES.entries())
    test(`films ${name} in the ${place}`, () => {
      for (const k of [0, 1]) {
        const [time, wx] = WEATHERS[(i + k) % 4] as (typeof WEATHERS)[number]
        const scene = SCENES[(i * 3 + k * 5) % SCENES.length] as string
        const film = shootPet(null, { scene, stamp: 1, isWinter: false, W: k === 0 ? 520 : 1100, now: 25_000, act: null, actStamp: 0, look: { place, time, wx }, helpers: 0 }, art)
        expect(film.svg.length < 131_072).toBe(true)
        expect(/NaN|undefined|Infinity/.test(film.svg)).toBe(false)
      }
    })
  test(`${name} fits in a boat and under the sea, with nothing cut off`, () => {
    for (const place of ['open', 'sea']) for (const wx of ['clear', 'storm']) {
      const w = createWalker(900, 5, id)
      const look: Look = { place, time: 'day', wx }
      for (const scene of SCENES) {
        act(w, scene, w.t + 1)
        for (let i = 0; i < 90; i += 1) {
          board(w, look, w.t)
          step(w, art, 0.03)
          const s = shotOf(w, art)
          expect(s.lift <= Math.max(0, FLOOR - 1 - reachOf(art, s.move).top) || w.afloat === 0).toBe(true)
        }
        // Surfers bring a board of their own.
        const isSailing = place === 'open' && !(scene === 'surf' && w.trip === null)
        expect([mast(w, look, w.t).length > 0, hull(w, look, w.t).length > 0]).toEqual([isSailing, isSailing])
      }
    }
  })
  test(`${name}, the boat and the rain are within what the app can draw`, () => {
    for (const [place, wx] of [['open', 'storm'], ['open', 'rain'], ['desert', 'storm'], ['north', 'storm']] as const) {
      const w = createWalker(2400, 5, id)
      const look: Look = { place, time: 'night', wx }
      for (const scene of ['idle', 'surf', 'done', 'crew']) {
        act(w, scene, w.t + 1)
        for (let i = 0; i < 60; i += 1) { board(w, look, w.t); step(w, art, 0.05) }
        const s = shotOf(w, art)
        let n = boxes(art, s.move, s.frame, s.options).length + mast(w, look, w.t).length + hull(w, look, w.t).length
        over(w, look, w.t, () => { n += 1 })
        expect(n < 740).toBe(true)
      }
    }
  })
}

test('only the open sea has a boat', () => {
  for (const place of NAMES) {
    const w = createWalker(600)
    board(w, { place, time: 'day', wx: 'clear' }, 3)
    expect(w.isBoat).toBe(place === 'open')
  }
  const w = createWalker(600)
  board(w, null, 3)
  expect([w.isBoat, w.afloat]).toEqual([false, 0])
})
test('the weather comes in strips that add up', () => {
  for (const place of NAMES) {
    const look: Look = { place, time: 'day', wx: 'storm' }
    const area = (list: readonly (readonly [number, number, number, number, string])[]) => list.reduce((sum, [x, , w, h]) => sum + Math.max(0, Math.min(1000, x + w) - Math.max(0, x)) * h, 0)
    const view = { look, was: look, since: 0 }
    const parts = [0, 1].flatMap(i => weatherIn(view, 1e7, 1000, 3, i * 500, i * 500 + 500))
    const whole = weather(look, 1000, 3).filter(b => b[1] < 80 && b[1] + b[3] > 0)
    expect(Math.abs(area(parts) - area(whole)) <= area(whole) * 0.02).toBe(true)
  }
})
test('the night makes everybody a little bluer, and leaves shadows alone', () => {
  const night = tint({ place: 'meadow', time: 'night', wx: 'clear' })
  expect(night('#ffffff')).not.toBe('#ffffff')
  expect(night('#8888883d')).toBe('#8888883d')
  expect(tint(null)('#ffffff')).toBe('#ffffff')
})
