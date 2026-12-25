import { expect, mock, test } from 'claude-code/testing'

import type { Register } from 'claude-code'

import { NAMES } from './when'

const BAND = {
  plugin: 'desk-buddy', component: 'AbovePrompt', requestId: 'above-prompt', surface: 'desktop',
  props: { hasSurvey: false, isCollapsed: false, isWorking: true, maxRows: 20, bodyColumns: 80, scroll: { offset: 0, bodyRows: 20 }, view: {} },
} as const
const RUN = { command: 'desk-buddy', origin: { kind: 'composer' }, presentation: { isFullscreen: false, columns: 100 } } as const
type Props = { helpers: number; strips: number; choice: { place: string; time: string; weather: string } }

const setUp = (on: Parameters<Register>[0], kept?: unknown) => {
  const store = new Map<string, unknown>(kept === undefined ? [] : [['outlook', kept]])
  on('command.register', () => ({ value: { command: 'desk-buddy' } }))
  on('session.start', (_, e) => ({ cwd: e.cwd }))
  on('turn.start', (_, e) => ({ turnId: e.turnId }))
  on('turn.complete', (_, e) => ({ text: e.answer }))
  on('store.get', (_, e) => ({ value: store.get(e.key) }))
  on('store.set', (_, e) => { store.set(e.key, e.value); return { value: undefined } })
  return store
}

test('goes where it is told, and remembers it unless told "here"', async ($, on) => {
  mock.clock(on, { now: 1_000_000 })
  const store = setUp(on, { place: 'beach', time: 'own', weather: 'auto' })
  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })
  const place = async () => {
    const ui = await $.ui.mount(BAND)
    const pet = await ui.find({ type: 'Client', key: 'pet' })
    await ui.unmount()
    return (pet?.props.props as Props).choice.place
  }
  expect(await place()).toBe('beach')
  await $.command.run({ ...RUN, args: 'place south pole' })
  expect(await place()).toBe('south')
  expect((store.get('outlook') as Props['choice']).place).toBe('south')
  await $.command.run({ ...RUN, args: 'place desert here' })
  expect(await place()).toBe('desert')
  expect((store.get('outlook') as Props['choice']).place).toBe('south')
  await $.command.run({ ...RUN, args: 'place nowhere' })
  expect(await place()).toBe('desert')
})

test('ignores a stored choice it cannot read', async ($, on) => {
  mock.clock(on, { now: 1_000_000 })
  setUp(on, { place: 'moon', time: 7 })
  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })
  const ui = await $.ui.mount(BAND)
  expect(((await ui.find({ type: 'Client', key: 'pet' }))?.props.props as Props).choice.place).toBe('mix')
  await ui.unmount()
})

test('counts the helpers that are really at work', async ($, on) => {
  const clock = mock.clock(on, { now: 1_000_000 })
  setUp(on)
  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })
  const helpers = async () => {
    const ui = await $.ui.mount(BAND)
    const pet = await ui.find({ type: 'Client', key: 'pet' })
    await ui.unmount()
    return (pet?.props.props as Props).helpers
  }
  await $.turn.start({ text: 'go', turnId: 't0' })
  for (const id of ['a', 'b', 'c']) await $.turn.start({ text: 'x', turnId: `t-${id}`, agentId: id })
  await clock.advance(10)
  expect(await helpers()).toBe(3)
  await $.turn.complete({ turnId: 't-b', agentId: 'b', answer: '', reason: 'answer', isAborted: false, durationMs: 1 })
  await clock.advance(10)
  expect(await helpers()).toBe(2)
  // The others go quiet without a word.
  await clock.advance(12 * 60_000)
  // Never back to a made-up crowd while Claude is at work.
  expect(await helpers()).toBe(1)
})

test('draws scenery in strips, and none when it is off', async ($, on) => {
  mock.clock(on, { now: 1_000_000 })
  setUp(on, { place: 'off', time: 'own', weather: 'auto' })
  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })
  const strips = async (bodyColumns: number) => {
    const ui = await $.ui.mount({ ...BAND, props: { ...BAND.props, bodyColumns } })
    const list = await ui.findAll({ type: 'Client' })
    await ui.unmount()
    return list.length - 1
  }
  expect(await strips(100)).toBe(0)
  await $.command.run({ ...RUN, args: 'place north' })
  expect([await strips(60), await strips(100), await strips(200), await strips(300)]).toEqual([1, 2, 3, 4])
})

for (const place of NAMES)
  test(`runs live in the ${place}, played with`, async ($, on) => {
    mock.clock(on, { now: 1_000_000 })
    setUp(on, { place, time: 'night', weather: 'storm' })
    await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })
    const ui = await $.ui.mount(BAND)
    for (const args of ['idle', 'surf', 'write', 'idle']) {
      await $.command.run({ ...RUN, args })
      await ui.advance(200)
      await ui.pointer({ in: 'pet', type: 'down', x: 38, y: 2, button: 'left' })
      await ui.pointer({ in: 'pet', type: 'move', x: 50, y: 1, button: 'left' })
      await ui.pointer({ in: 'pet', type: 'up', x: 55, y: 1, button: 'left' })
      await ui.advance(150)
      expect((await ui.findAll({ type: 'Client' })).length).toBe(3)
    }
    await ui.unmount()
  })

for (const surface of ['desktop', 'vscode', 'mobile'] as const)
  test(`asks once where he should live, on ${surface}`, async ($, on) => {
    const clock = mock.clock(on, { now: 1_000_000 })
    const store = setUp(on)
    on('ui.toast', () => ({ value: undefined }))
    const start = () => $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })
    await start()
    const ui = await $.ui.mount({ ...BAND, surface })
    const has = async (key: string) => (await ui.find({ type: 'Button', key })) !== undefined
    // Nothing to stay in until something has been tried.
    expect([await has('try-beach'), await has('stay'), await has('mix')]).toEqual([true, false, true])
    await ui.press({ key: 'try-beach' })
    await ui.press({ key: 'try-north' })
    expect(await has('stay')).toBe(true)
    // Trying keeps nothing.
    expect(store.has('outlook')).toBe(false)
    if (surface === 'desktop') expect(((await ui.find({ type: 'Client', key: 'pet' }))?.props.props as Props).choice).toEqual({ place: 'north', time: 'night', weather: 'clear' })
    await ui.press({ key: 'stay' })
    expect(store.get('outlook')).toEqual({ place: 'north', time: 'own', weather: 'auto' })
    expect(await has('try-beach')).toBe(false)
    await clock.advance(1000)
    await start()
    expect(await has('try-beach')).toBe(false)
    // Asked for again, and this time all of them.
    await $.command.run({ ...RUN, args: 'choose' })
    expect(await has('try-beach')).toBe(true)
    await ui.press({ key: 'mix' })
    expect((store.get('outlook') as Props['choice']).place).toBe('mix')
    await ui.unmount()
  })

test('stops asking once another window has the answer', async ($, on) => {
  const clock = mock.clock(on, { now: 1_000_000 })
  const store = setUp(on)
  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })
  store.set('outlook', { place: 'sea', time: 'own', weather: 'auto' })
  await clock.advance(61_000)
  const ui = await $.ui.mount(BAND)
  expect(await ui.find({ type: 'Button', key: 'mix' })).toBe(undefined)
  expect(((await ui.find({ type: 'Client', key: 'pet' }))?.props.props as Props).choice.place).toBe('sea')
  await ui.unmount()
})

for (const surface of ['desktop', 'vscode'] as const)
  test(`draws in a chat left open over the update, on ${surface}`, async ($, on) => {
    mock.clock(on, { now: 1_000_000 })
    setUp(on)
    // What 0.4.1 kept: no count of helpers.
    on('state.get', { plugin: 'desk-buddy', key: 'buddy' }, () => ({ value: { value: { scene: 'think', isWinter: true, stamp: 5 }, version: 1 } }) as never)
    const ui = await $.ui.mount({ ...BAND, surface })
    if (surface === 'desktop') {
      const props = (await ui.find({ type: 'Client', key: 'pet' }))?.props.props as Record<string, unknown>
      expect(Object.entries(props).filter(([, v]) => v === undefined)).toEqual([])
      expect(props.helpers).toBe(0)
    } else expect(await ui.find({ type: 'Svg' }) === undefined).toBe(false)
    await ui.unmount()
  })
