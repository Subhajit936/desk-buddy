// What every character has to pass. Each has a test file of its own that calls this.
import { expect, mock, test } from 'claude-code/testing'

import { ALT, SCENES } from '../scenes'
import { titleOf } from './cast'
import { boxes, holds } from './player.mjs'
import type { Art } from './player.mjs'
import { isCrewStale, shootPet } from './reel'
import type { PetFilm } from './reel'
import { FLOOR, act, createWalker, isOn, point, shotOf, step, wayOf } from './walk'
import type { Walker } from './walk'

export const BAND = {
  plugin: 'desk-buddy', component: 'AbovePrompt', requestId: 'above-prompt', surface: 'desktop',
  props: { hasSurvey: false, isCollapsed: false, isWorking: true, maxRows: 20, bodyColumns: 80, scroll: { offset: 0, bodyRows: 20 }, view: {} },
} as const
export type On = Parameters<typeof mock.clock>[0]
export type Body = Extract<Parameters<typeof test>[1], (...args: never[]) => unknown>
export const open = async ($: Parameters<Body>[0], on: On, kept = new Map<string, unknown>(), isBroken = false) => {
  on('store.get', (_, e) => { if (isBroken) throw new Error('no memory'); return { value: kept.get(e.key) } })
  on('store.set', (_, e) => { if (isBroken) throw new Error('no memory'); kept.set(e.key, e.value); return { value: undefined } })
  const clock = mock.clock(on)
  on('command.register', () => ({ value: { command: 'desk-buddy' } }))
  on('session.start', (_, e) => ({ cwd: e.cwd }))
  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })
  const say = (args: string) => $.command.run({ command: 'desk-buddy', args, origin: { kind: 'composer' }, presentation: { isFullscreen: false, columns: 100 } })
  return { clock, say }
}

export const tryPet = (art: Art) => {
const id = art.id
const name = titleOf(id)
for (const scene of SCENES)
  test(`${name} lives through ${scene}: click, drag and throw`, async ($, on) => {
    const { say } = await open($, on)
    await say(`pet ${name.toLowerCase()}`)
    await say(scene)
    const ui = await $.ui.mount(BAND)
    await ui.advance(160)
    await ui.pointer({ in: id, type: 'move', x: 11, y: 2 })
    await ui.pointer({ in: id, type: 'down', x: 11, y: 2, button: 'left' })
    await ui.pointer({ in: id, type: 'move', x: 30, y: 1, button: 'left' })
    await ui.advance(100)
    await ui.pointer({ in: id, type: 'up', x: 40, y: 1, button: 'left' })
    await ui.advance(160)
    expect(await ui.find({ type: 'Client', key: id })).toBeDefined()
    await ui.unmount()
  })

const run = (w: Walker, secs: number, each: () => void = () => {}) => { for (let t = 0; t < secs; t += 0.016) { step(w, art, 0.016); each() } }
// Where his body is right now: the part of him that must never leave the window.
const body = (w: Walker) => {
  const s = shotOf(w, art)
  const h = holds(art, s.move, s.frame, s.options.flip)
  return s.x + (h.leftFoot.x + h.rightFoot.x) / 2
}
// Nothing solid may be cut off at the top of the stage.
const top = (w: Walker) => {
  const s = shotOf(w, art)
  const list = art.f[s.move]?.[s.frame] ?? []
  let high = 0
  for (let i = 0; i < list.length; i += 3) if (!/^(mirror ball|zzz|tiles|bubble|steam)$/.test(art.n[art.p[list[i] as number]?.[0] ?? 0] ?? '')) high = Math.max(high, -(list[i + 2] as number))
  return FLOOR - high - s.lift
}

for (const W of [120, 200, 576, 1100, 2400])
  test(`${name} stays in a window ${W} pixels wide, whatever he does`, () => {
    const w = createWalker(W, 5, id)
    for (const scene of [...SCENES, ...SCENES.toReversed()]) {
      act(w, scene, w.t + 1)
      run(w, 3, () => expect(body(w) >= 14 && body(w) <= W - 14 && top(w) >= -9).toBe(true))
      const s = shotOf(w, art)
      if (scene !== 'run' && scene !== 'idle') expect(s.move).toBe(scene)
    }
  })

test('goes both ways', () => {
  const w = createWalker(700, 5, id)
  act(w, 'run', 1)
  const seen = new Set<boolean>()
  let before = w.x
  run(w, 12, () => {
    const s = shotOf(w, art)
    if (s.move === 'run' && Math.abs(w.x - before) > 0.5) { seen.add(s.options.flip === true); expect(w.x < before).toBe(s.options.flip === true) }
    before = w.x
  })
  expect(seen.size).toBe(2)
  act(w, 'think', 2)
  let last = shotOf(w, art)
  run(w, 2, () => {
    const s = shotOf(w, art)
    if (wayOf(id).isRoller && last.move === 'run' && s.move !== 'run') expect(Math.min(last.frame % 24, 24 - (last.frame % 24)) <= 3).toBe(true)
    last = s
  })
  expect(last.move).toBe('think')
})

test('can be picked up, carried and thrown both ways', () => {
  for (const way of [1, -1]) {
    const w = createWalker(900, 5, id)
    w.x = 450
    act(w, 'write', 1)
    run(w, 0.5)
    expect(isOn(w, art, 450, 30)).toBe(true)
    point(w, art, 'down', 450, FLOOR - 30)
    for (let i = 1; i <= 12; i += 1) { point(w, art, 'move', 450 + way * i * 14, 20); run(w, 0.016) }
    expect(shotOf(w, art).move).toBe('dance')
    expect(top(w) >= -4).toBe(true)
    expect(way * (w.x - 450) > 60).toBe(true)
    point(w, art, 'up', 450 + way * 182, 20)
    expect(w.isFlying).toBe(true)
    run(w, 0.1)
    expect(shotOf(w, art).move).toBe('run')
    run(w, 6)
    expect([w.isFlying, w.y, shotOf(w, art).move]).toEqual([false, 0, 'write'])
  }
})

test('a click makes him dance, five make him dizzy, and one beside him calls him', () => {
  const w = createWalker(900, 5, id)
  w.x = 200
  const click = (x: number) => { point(w, art, 'down', x, 50); run(w, 0.05); point(w, art, 'up', x, 50); run(w, 0.05) }
  click(200)
  expect(shotOf(w, art).move).toBe('dance')
  for (let i = 0; i < 4; i += 1) click(200)
  expect([shotOf(w, art).move, shotOf(w, art).options.swapKey]).toEqual(['oops', 'dizzy'])
  run(w, 3)
  click(700)
  run(w, 3)
  expect(Math.round(w.x)).toBe(700)
})

test('an error plays its accident once', () => {
  const w = createWalker(600, 5, id)
  act(w, 'oops', 1)
  const seen: number[] = []
  run(w, 9, () => { const s = shotOf(w, art); if (seen.at(-1) !== s.frame) seen.push(s.frame) })
  expect(seen.filter(f => f === 3).length).toBe(1)
  // One picture after another, and from the last of the rest back to its first.
  const [from, to] = wayOf(id).after
  expect(seen.slice(1).every((f, i) => f === (seen[i] === to ? from : (seen[i] as number) + 1))).toBe(true)
})

test('one small Momo for each helper', () => {
  const w = createWalker(600, 5, id)
  const count = (n: number) => { w.helpers = n; act(w, 'crew', 1); run(w, 1); const s = shotOf(w, art); return boxes(art, s.move, 0, s.options).length }
  const [one, two, three, many] = [count(1), count(2), count(3), count(9)] as [number, number, number, number]
  expect(one < two && two < three && three === many).toBe(true)
})

for (const W of [200, 440, 760, 1100]) for (const scene of SCENES)
  test(`films ${name}: ${scene}, ${W} wide`, () => {
    const ask = { scene: 'idle', stamp: 1, isWinter: false, W, now: 25_000, act: null, actStamp: 0, look: null, helpers: 0 }
    let film: PetFilm = shootPet(null, ask, art)
    let now = ask.now
    // From one picture to the next until he has settled into it.
    for (let i = 0; i < 6; i += 1) {
      now += Math.min(film.lastsMs, 1500)
      film = shootPet(film, { ...ask, scene, stamp: 2, now }, art)
      expect(film.svg.length < 131_072).toBe(true)
      expect(/NaN|undefined|Infinity/.test(film.svg)).toBe(false)
      expect(film.lastsMs >= 120).toBe(true)
      if (film.lastsMs > 60_000) break
    }
    if (scene !== 'idle') expect(film.lastsMs > 60_000).toBe(true)
    for (const act of ['pet', 'feed'] as const) {
      const next = shootPet(film, { ...ask, scene, stamp: 2, now: now + 700, act, actStamp: act === 'pet' ? 1 : 2 }, art)
      expect(next.svg.length < 131_072).toBe(true)
      expect(/NaN|undefined|Infinity/.test(next.svg)).toBe(false)
    }
  })

test('a new number of helpers asks for a new picture', () => {
  const ask = { scene: 'crew', stamp: 1, isWinter: false, W: 600, now: 25_000, act: null, actStamp: 0, look: null, helpers: 1 }
  const film = shootPet(null, ask, art)
  expect([isCrewStale(film, ask), isCrewStale(film, { ...ask, helpers: 2 }), isCrewStale(film, { ...ask, helpers: 5 })]).toEqual([false, true, true])
})

for (const scene of [...SCENES, 'dance'])
  test(`${scene} is within what the app can draw`, () => {
    // 768 of the longest boxes were taken by the real app. Hearts and dust need some room too.
    for (let i = 0; i < 48; i += 5) expect(boxes(art, scene, i).length < 640).toBe(true)
  })

test('every action has words for a screen reader', () => {
  for (const scene of SCENES) expect(ALT[scene].replace('Claude', name).startsWith(name)).toBe(true)
})
}
