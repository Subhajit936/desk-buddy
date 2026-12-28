import { expect, mock, test } from 'claude-code/testing'

import momo from './pets/momo.mjs'
import { boxes, holds } from './pets/player.mjs'
import { isCrewStale, shootPet } from './pets/reel'
import type { PetFilm } from './pets/reel'
import { FLOOR, act, createWalker, isOn, point, shotOf, step } from './pets/walk'
import type { Walker } from './pets/walk'
import { ALT, SCENES } from './scenes'

const BAND = {
  plugin: 'desk-buddy', component: 'AbovePrompt', requestId: 'above-prompt', surface: 'desktop',
  props: { hasSurvey: false, isCollapsed: false, isWorking: true, maxRows: 20, bodyColumns: 80, scroll: { offset: 0, bodyRows: 20 }, view: {} },
} as const
type On = Parameters<typeof mock.clock>[0]
type Body = Extract<Parameters<typeof test>[1], (...args: never[]) => unknown>
const open = async ($: Parameters<Body>[0], on: On, kept = new Map<string, unknown>(), isBroken = false) => {
  on('store.get', (_, e) => { if (isBroken) throw new Error('no memory'); return { value: kept.get(e.key) } })
  on('store.set', (_, e) => { if (isBroken) throw new Error('no memory'); kept.set(e.key, e.value); return { value: undefined } })
  const clock = mock.clock(on)
  on('command.register', () => ({ value: { command: 'desk-buddy' } }))
  on('session.start', (_, e) => ({ cwd: e.cwd }))
  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })
  const say = (args: string) => $.command.run({ command: 'desk-buddy', args, origin: { kind: 'composer' }, presentation: { isFullscreen: false, columns: 100 } })
  return { clock, say }
}

test('the little Claude is there until someone asks for Momo', async ($, on) => {
  const { say } = await open($, on)
  const who = async () => {
    const ui = await $.ui.mount(BAND)
    const got = [await ui.find({ type: 'Client', key: 'pet' }), await ui.find({ type: 'Client', key: 'momo' })].map(c => c !== undefined && c !== null)
    await ui.unmount()
    return got
  }
  expect(await who()).toEqual([true, false])
  await say('pet momo')
  expect(await who()).toEqual([false, true])
  expect((await say('think')).text).toBe('Momo is thinking')
  await say('pet dragon')
  expect(await who()).toEqual([false, true])
  await say('pet claude')
  expect(await who()).toEqual([true, false])
})

// A chat with a memory: what is kept, and who stands there when it opens.
const chat = async ($: Parameters<Body>[0], on: On, kept: Map<string, unknown>, isBroken = false) => {
  const { say } = await open($, on, kept, isBroken)
  const who = async () => {
    const ui = await $.ui.mount(BAND)
    const isMomo = (await ui.find({ type: 'Client', key: 'momo' })) != null
    const isClaude = (await ui.find({ type: 'Client', key: 'pet' })) != null
    await ui.unmount()
    return isMomo === isClaude ? 'both or none' : isMomo ? 'momo' : 'claude'
  }
  return { say, who }
}

test('the pick is remembered, and going back is as well', async ($, on) => {
  const kept = new Map<string, unknown>()
  const { say, who } = await chat($, on, kept)
  expect(kept.has('pet')).toBe(false)
  expect((await say('pet momo')).text).toMatch(/^Momo is here/)
  expect([kept.get('pet'), await who()]).toEqual(['momo', 'momo'])
  await say('pet claude')
  expect([kept.get('pet'), await who()]).toEqual(['claude', 'claude'])
})
test('"here" changes this chat and keeps nothing', async ($, on) => {
  const kept = new Map<string, unknown>([['pet', 'momo']])
  const { say, who } = await chat($, on, kept)
  expect(await who()).toBe('momo')
  await say('pet claude here')
  expect([kept.get('pet'), await who()]).toEqual(['momo', 'claude'])
  await say('PET Momo')
  expect(await who()).toBe('momo')
})
test('names nobody has are answered with the list', async ($, on) => {
  const kept = new Map<string, unknown>()
  const { say, who } = await chat($, on, kept)
  expect((await say('pet')).text).toMatch(/little Claude is here now[^]*claude, momo/)
  expect((await say('pet dragon')).text).toMatch(/no "dragon"[^]*claude, momo/)
  expect((await say('pet here')).text).toMatch(/claude, momo/)
  expect([kept.has('pet'), await who()]).toEqual([false, 'claude'])
})
for (const odd of ['phoenix', '', 7, null, { id: 'momo' }])
  test(`a kept ${JSON.stringify(odd)} shows the little Claude`, async ($, on) => {
    const { who } = await chat($, on, new Map<string, unknown>([['pet', odd]]))
    expect(await who()).toBe('claude')
  })
test('a memory that cannot be read shows the little Claude', async ($, on) => {
  const { say, who } = await chat($, on, new Map(), true)
  expect(await who()).toBe('claude')
  // Picking still works here, and he says that it was not kept.
  expect((await say('pet momo')).text).toMatch(/could not be saved/)
  expect(await who()).toBe('momo')
})

for (const scene of SCENES)
  test(`Momo lives through ${scene}: click, drag and throw`, async ($, on) => {
    const { say } = await open($, on)
    await say('pet momo')
    await say(scene)
    const ui = await $.ui.mount(BAND)
    await ui.advance(400)
    await ui.pointer({ in: 'momo', type: 'move', x: 11, y: 2 })
    await ui.pointer({ in: 'momo', type: 'down', x: 11, y: 2, button: 'left' })
    await ui.pointer({ in: 'momo', type: 'move', x: 30, y: 1, button: 'left' })
    await ui.advance(100)
    await ui.pointer({ in: 'momo', type: 'up', x: 40, y: 1, button: 'left' })
    await ui.advance(300)
    expect(await ui.find({ type: 'Client', key: 'momo' })).toBeDefined()
    await ui.unmount()
  })

const run = (w: Walker, secs: number, each: () => void = () => {}) => { for (let t = 0; t < secs; t += 0.016) { step(w, momo, 0.016); each() } }
// Where his body is right now: the part of him that must never leave the window.
const body = (w: Walker) => {
  const s = shotOf(w, momo)
  const h = holds(momo, s.move, s.frame, s.options.flip)
  return s.x + (h.leftFoot.x + h.rightFoot.x) / 2
}

for (const W of [120, 200, 576, 1100, 2400])
  test(`Momo stays in a window ${W} pixels wide, whatever he does`, () => {
    const w = createWalker(W, 5)
    for (const scene of [...SCENES, ...SCENES.toReversed()]) {
      act(w, scene, w.t + 1)
      run(w, 3, () => expect(body(w) >= 14 && body(w) <= W - 14).toBe(true))
      const s = shotOf(w, momo)
      if (scene !== 'run' && scene !== 'idle') expect(s.move).toBe(scene)
    }
  })

test('he goes both ways, and always ends on his feet', () => {
  const w = createWalker(700, 5)
  act(w, 'run', 1)
  const seen = new Set<boolean>()
  let before = w.x
  run(w, 12, () => {
    const s = shotOf(w, momo)
    if (s.move === 'run' && Math.abs(w.x - before) > 0.5) { seen.add(s.options.flip === true); expect(w.x < before).toBe(s.options.flip === true) }
    before = w.x
  })
  expect(seen.size).toBe(2)
  act(w, 'think', 2)
  let last = shotOf(w, momo)
  run(w, 2, () => {
    const s = shotOf(w, momo)
    if (last.move === 'run' && s.move !== 'run') expect(Math.min(last.frame % 24, 24 - (last.frame % 24)) <= 3).toBe(true)
    last = s
  })
  expect(last.move).toBe('think')
})

test('he can be picked up, carried and thrown both ways', () => {
  for (const way of [1, -1]) {
    const w = createWalker(900, 5)
    w.x = 450
    act(w, 'write', 1)
    run(w, 0.5)
    expect(isOn(w, momo, 450, 30)).toBe(true)
    point(w, momo, 'down', 450, FLOOR - 30)
    for (let i = 1; i <= 12; i += 1) { point(w, momo, 'move', 450 + way * i * 14, 20); run(w, 0.016) }
    expect(shotOf(w, momo).move).toBe('dance')
    expect(way * (w.x - 450) > 60).toBe(true)
    point(w, momo, 'up', 450 + way * 182, 20)
    expect(w.isFlying).toBe(true)
    run(w, 0.1)
    expect(shotOf(w, momo).move).toBe('run')
    run(w, 6)
    expect([w.isFlying, w.y, shotOf(w, momo).move]).toEqual([false, 0, 'write'])
  }
})

test('a click makes him dance, five make him dizzy, and one beside him calls him', () => {
  const w = createWalker(900, 5)
  w.x = 200
  const click = (x: number) => { point(w, momo, 'down', x, 50); run(w, 0.05); point(w, momo, 'up', x, 50); run(w, 0.05) }
  click(200)
  expect(shotOf(w, momo).move).toBe('dance')
  for (let i = 0; i < 4; i += 1) click(200)
  expect([shotOf(w, momo).move, shotOf(w, momo).options.swapKey]).toEqual(['oops', 'dizzy'])
  run(w, 3)
  click(700)
  run(w, 3)
  expect(Math.round(w.x)).toBe(700)
})

test('an error plays its accident once', () => {
  const w = createWalker(600, 5)
  act(w, 'oops', 1)
  const seen: number[] = []
  run(w, 9, () => { const s = shotOf(w, momo); if (seen.at(-1) !== s.frame) seen.push(s.frame) })
  expect(seen.filter(f => f === 3).length).toBe(1)
  // Neighbours in time are neighbours in the drawing: nothing jumps.
  const steps = seen.slice(1).map((f, i) => Math.abs(f - (seen[i] as number)))
  expect(Math.max(...steps) <= 2).toBe(true)
})

test('one small Momo for each helper', () => {
  const w = createWalker(600, 5)
  const count = (n: number) => { w.helpers = n; act(w, 'crew', 1); run(w, 1); const s = shotOf(w, momo); return boxes(momo, s.move, 0, s.options).length }
  const [one, two, three, many] = [count(1), count(2), count(3), count(9)] as [number, number, number, number]
  expect(one < two && two < three && three === many).toBe(true)
})

for (const W of [200, 440, 760, 1100]) for (const scene of SCENES)
  test(`films Momo: ${scene}, ${W} wide`, () => {
    const ask = { scene: 'idle', stamp: 1, isWinter: false, W, now: 25_000, act: null, actStamp: 0, look: null, helpers: 0 }
    let film: PetFilm = shootPet(null, ask, momo)
    let now = ask.now
    // From one picture to the next until he has settled into it.
    for (let i = 0; i < 6; i += 1) {
      now += Math.min(film.lastsMs, 1500)
      film = shootPet(film, { ...ask, scene, stamp: 2, now }, momo)
      expect(film.svg.length < 131_072).toBe(true)
      expect(/NaN|undefined|Infinity/.test(film.svg)).toBe(false)
      expect(film.lastsMs >= 120).toBe(true)
      if (film.lastsMs > 60_000) break
    }
    if (scene !== 'idle') expect(film.lastsMs > 60_000).toBe(true)
    for (const act of ['pet', 'feed'] as const) {
      const next = shootPet(film, { ...ask, scene, stamp: 2, now: now + 700, act, actStamp: act === 'pet' ? 1 : 2 }, momo)
      expect(next.svg.length < 131_072).toBe(true)
      expect(/NaN|undefined|Infinity/.test(next.svg)).toBe(false)
    }
  })

test('a new number of helpers asks for a new picture', () => {
  const ask = { scene: 'crew', stamp: 1, isWinter: false, W: 600, now: 25_000, act: null, actStamp: 0, look: null, helpers: 1 }
  const film = shootPet(null, ask, momo)
  expect([isCrewStale(film, ask), isCrewStale(film, { ...ask, helpers: 2 }), isCrewStale(film, { ...ask, helpers: 5 })]).toEqual([false, true, true])
})

test('every action has words for a screen reader', () => {
  for (const scene of SCENES) expect(ALT[scene].replace('Claude', 'Momo').startsWith('Momo')).toBe(true)
})
