import { expect, test } from 'claude-code/testing'

import { paintHim, scenery, visit } from './compose'
import { FIRST, NAMES, lookAt, readChoice, viewAt } from './when'
import { SCENERY, create, pointer, step } from './world'
import type { World } from './world'
import approved from './worlds/approved.mjs'
import { VERSIONS, fingerprint } from './worlds/fingerprint'

type Seen = { tag: string; x: number; y: number; w: number; h: number; color: string }
const draw = (w: World) => {
  const out: Seen[] = []
  paintHim(w, w.place, w.clock, (tag, _part, _z, x, y, wide, high, color) => { if (wide >= 0.4 && high >= 0.4) out.push({ tag, x, y, w: wide, h: high, color }) })
  return out
}
const live = (w: World, look: World['place'], secs: number) => {
  for (let i = 0; i < secs * 40; i += 1) { visit(w, look, (w.clock + 0.025) % 40.39); step(w, 0.025) }
}
// Roughly what the app counts for one block.
const weigh = (list: readonly Pick<Seen, 'color'>[]) => list.reduce((n, b) => n + 124 + b.color.length, 0)

const prints = approved
for (const place of NAMES)
  test(`draws the ${place} as it was approved`, () => {
    for (const [time, wx] of VERSIONS) expect([time, wx, fingerprint({ place, time, wx })]).toEqual([time, wx, prints[`${place} ${time} ${wx}`] ?? 'missing'])
  })

// One thing he must be wearing in each place, by a colour nothing else on him has.
const WORN: Record<string, (time: string, wx: string) => string | null> = {
  meadow: (_, wx) => (wx === 'clear' ? null : '#4c94e8'),
  beach: (time, wx) => (wx !== 'clear' ? '#4c94e8' : time === 'day' ? '#2a2a38' : null),
  sea: () => '#cff4ff',
  open: (_, wx) => (wx === 'storm' ? 'yellow' : wx === 'clear' ? 'cap' : '#4c94e8'),
  mountains: () => '#3e6fb5',
  snowy: () => '#e0566a',
  north: () => '#3f72b5',
  south: () => '#2c3347',
  desert: () => '#1fa39a',
}
for (const place of NAMES) test(`dresses him for the ${place} in everything he does`, () => {
  for (const [time, wx] of VERSIONS) for (const scene of SCENERY) {
    const look = { place, time, wx }
    const w = create(500, 80)
    visit(w, look, 3)
    w.scene = scene
    live(w, look, 2)
    const worn = draw(w).filter(b => /^w-[\d.]+-b0$/.test(b.tag))
    const want = WORN[place]?.(time, wx) ?? null
    const label = `${place} ${time} ${wx} ${scene}`
    if (want === null) continue
    const list = want.startsWith('#') && time !== 'night' ? worn.filter(b => b.color.toLowerCase().startsWith(want)) : worn
    expect([label, list.length > 0]).toEqual([label, true])
    // And it is on him, not left behind.
    const mid = list.reduce((n, b) => n + b.x + b.w / 2, 0) / list.length
    expect([label, Math.abs(mid - w.x - 24) < 50]).toEqual([label, true])
  }
})

for (const place of NAMES) test(`keeps the ${place} within what the app can draw`, () => {
  for (const [time, wx] of VERSIONS) for (const [W, strips] of [[640, 1], [1300, 2], [2000, 3], [2600, 4]] as const) {
    const look = { place, time, wx }
    for (let i = 0; i < strips; i += 1)
      expect(weigh(scenery({ look, was: look, since: 0 }, 29_000, W, false, (W * i) / strips, (W * (i + 1)) / strips).map(b => ({ color: b[4] }))) < 99_000).toBe(true)
    const w = create(W, 80)
    visit(w, look, 3)
    w.scene = 'search'
    live(w, look, 1)
    expect(weigh(draw(w)) < 99_000).toBe(true)
  }
})

for (const place of NAMES) test(`walks to his spot in the ${place} and back to work without a leap`, () => {
  for (const [time, wx] of VERSIONS) {
    const look = { place, time, wx }
    const w = create(760, 80)
    visit(w, look, 1)
    let last = { x: w.x, y: w.y + w.raise }
    for (const scene of ['idle', 'write', 'idle', 'surf']) {
      w.scene = scene
      for (let i = 0; i < 260; i += 1) {
        live(w, look, 0.025)
        const now = { x: w.x, y: w.y + w.raise }
        const label = `${place} ${time} ${wx} ${scene} ${i}`
        // The slow clock starts over once in 40 seconds; the drawings meet there.
        expect([label, Math.abs(now.x - last.x) < 14 && Math.abs(now.y - last.y) < 14]).toEqual([label, true])
        last = now
      }
      if (scene === 'idle') expect(w.settled).toBe(1)
    }
  }
})

test('lets himself be picked up from his spot', () => {
  const look = { place: 'desert', time: 'day', wx: 'clear' }
  const w = create(760, 80)
  live(w, look, 9)
  expect(w.settled).toBe(1)
  const y = 80 - w.y - 16
  pointer(w, 'down', w.x + 20, y)
  pointer(w, 'move', w.x + 90, 20)
  live(w, look, 0.3)
  expect(w.held === null).toBe(false)
  pointer(w, 'up', w.x + 40, 20)
  live(w, look, 0.1)
  expect(w.settled).toBe(0)
  live(w, look, 12)
  expect(w.settled).toBe(1)
})

test('knows the hour, the weather and the place from the clock alone', () => {
  const seen = new Set<string>()
  let last = ''
  for (let slot = 0; slot < 27; slot += 1) {
    const place = lookAt({ ...FIRST, place: 'mix' }, slot * 20 * 60_000 + 5)?.place ?? ''
    expect(place === last).toBe(false)
    last = place
    seen.add(place)
  }
  expect(seen.size).toBe(9)
  for (let ms = 0; ms < 24 * 3600_000; ms += 60_000) {
    const look = lookAt(FIRST, ms)
    if (look !== null && look.wx !== 'clear') expect(look.time === 'day' || look.time === 'night').toBe(true)
  }
  expect(lookAt({ ...FIRST, place: 'off' }, 1)).toBe(null)
  const from = { ...FIRST, place: 'beach', time: 'day', weather: 'clear' }
  const to = { ...from, place: 'north' }
  expect(viewAt(to, 1_100_300, { choice: from, until: 1_100_000 })?.was?.place).toBe('beach')
  expect(viewAt(to, 1_102_000, { choice: from, until: 1_100_000 })?.was?.place).toBe('north')
})

test('understands what is asked for', () => {
  expect(readChoice('place North Pole time night here', FIRST)).toEqual({ choice: { ...FIRST, place: 'north', time: 'night' }, isHere: true })
  expect(readChoice('place under the sea weather storm', FIRST)).toEqual({ choice: { ...FIRST, place: 'sea', weather: 'storm' }, isHere: false })
  expect(readChoice('place mix', FIRST)).toEqual({ choice: { ...FIRST, place: 'mix' }, isHere: false })
  expect('problem' in (readChoice('place moon', FIRST) ?? {})).toBe(true)
  expect(readChoice('read', FIRST)).toBe(null)
})

test('draws one small Claude for each helper, fifteen at most', () => {
  for (const [helpers, shown] of [[1, 1], [4, 4], [15, 15], [40, 15]] as const) {
    const w = create(1100, 80)
    w.scene = 'crew'
    w.helpers = helpers
    live(w, null, 1)
    const all = new Set<string>()
    paintHim(w, null, 0, tag => { const m = /^crew-(\d+)-/.exec(tag); if (m?.[1] !== undefined) all.add(m[1]) })
    expect(all.size).toBe(shown)
  }
})
