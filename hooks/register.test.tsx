import { meters, short, until } from './meters'
import { expect, mock, test } from 'claude-code/testing'

const BAND = {
  plugin: 'desk-buddy', component: 'AbovePrompt', requestId: 'above-prompt', surface: 'desktop',
  props: { hasSurvey: false, isCollapsed: false, isWorking: true, maxRows: 20, bodyColumns: 80, scroll: { offset: 0, bodyRows: 20 }, view: {} },
} as const

test('acts out the turn', async ($, on) => {
  const clock = mock.clock(on)
  on('command.register', () => ({ value: { command: 'desk-buddy' } }))
  on('session.start', (_, e) => ({ cwd: e.cwd }))
  on('turn.start', (_, e) => ({ turnId: e.turnId }))
  on('turn.complete', (_, e) => ({ text: e.answer }))
  let during = ''
  const ui0 = async () => {
    const ui = await $.ui.mount(BAND)
    const pet = await ui.find({ type: 'Client', key: 'pet' })
    await ui.unmount()
    return (pet?.props.props as { scene: string } | undefined)?.scene ?? 'none'
  }
  on('tool.call', async () => { await clock.advance(1500); during = await ui0(); return { result: {} } })

  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })
  expect(await ui0()).toBe('idle')
  await $.turn.start({ text: 'hi', turnId: 't1' })
  expect(await ui0()).toBe('think')
  await $.tool.call({ tool: 'Bash', command: 'ls' })
  expect(during).toBe('run')
  await $.turn.complete({ turnId: 't1', answer: 'ok', reason: 'answer', isAborted: false, durationMs: 1 })
  expect(await ui0()).toBe('done')
  await clock.advance(6100)
  expect(await ui0()).toBe('idle')
  await clock.advance(5 * 60 * 1000 + 100)
  expect(await ui0()).toBe('sleep')
})

test('hears the mouse and keeps drawing in every scene', async ($, on) => {
  const clock = mock.clock(on)
  on('command.register', () => ({ value: { command: 'desk-buddy' } }))
  on('session.start', (_, e) => ({ cwd: e.cwd }))
  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })
  const ui = await $.ui.mount(BAND)
  for (const args of ['think', 'read', 'write', 'run', 'search', 'surf', 'crew', 'juggle', 'ask', 'done', 'oops', 'sleep', 'idle']) {
    await $.command.run({ command: 'desk-buddy', args, origin: { kind: 'composer' }, presentation: { isFullscreen: false, columns: 100 } })
    await ui.advance(320)
    await ui.pointer({ in: 'pet', type: 'down', x: 11, y: 3, button: 'left' })
    await ui.pointer({ in: 'pet', type: 'move', x: 30, y: 1, button: 'left' })
    await ui.pointer({ in: 'pet', type: 'up', x: 40, y: 1, button: 'left' })
    await ui.advance(160)
    expect(await ui.find({ type: 'Client' })).toBeDefined()
  }
  await ui.unmount()
  await clock.advance(1)
})

const FULL = {
  startedAt: 0,
  context: { tokens: 168_000, window: 1_000_000, percent: 17, breakdown: { rawMaxTokens: 400_000, isAutoCompactEnabled: true, autoCompactThreshold: 367_000 } },
  rateLimits: [{ kind: 'five_hour', percentUsed: 42.4, resetsAt: new Date(8_000_000).toISOString() }, { kind: 'seven_day', percentUsed: 91, resetsAt: new Date(300_000_000).toISOString() }],
}

test('shows the limits and the context beside him', async ($, on) => {
  const clock = mock.clock(on, { now: 0 })
  on('command.register', () => ({ value: { command: 'desk-buddy' } }))
  on('session.start', (_, e) => ({ cwd: e.cwd }))
  on('session.usage', () => ({ value: FULL as never }))
  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })
  await clock.advance(1)
  for (const bodyColumns of [60, 140]) {
    const ui = await $.ui.mount({ ...BAND, props: { ...BAND.props, bodyColumns } })
    for (const text of ['42%', '91%', /168k of 400k used/, /Compacts after 199k more/, /Resets in 2h 13m/])
      expect((await ui.find({ type: 'Text', text }))?.text).toBeDefined()
    await ui.unmount()
  }
})

test('says only what it knows', () => {
  const none = { now: 10, limits: [], tokens: null, window: null, limitTokens: null, compactAt: null }
  expect(meters(none).map(m => m.percent)).toEqual([null, null])
  // No plan limits on this account: context alone.
  expect(meters({ ...none, tokens: 500_000, window: 1_000_000 }).map(m => [m.id, m.percent])).toEqual([['context', 50]])
  // A window past its reset is unknown, not still full.
  expect(meters({ ...none, limits: [{ kind: 'five_hour', percent: 99, resetsAt: 5 }] })[0]?.percent).toBe(null)
  expect([short(1_000_000), short(400_000), short(1_250_000), until(8_000_000), until(300_000_000)]).toEqual(['1M', '400k', '1.3M', '2h 13m', '3d 11h'])
})

const START = { cwd: '/', surface: 'vscode', isInteractive: true } as const
const RUN = { command: 'desk-buddy', origin: { kind: 'composer' }, presentation: { isFullscreen: false, columns: 100 } } as const

// VS Code and the phone have no live drawing: they get clips, bars and buttons.
for (const scene of ['think', 'read', 'write', 'run', 'search', 'surf', 'crew', 'juggle', 'ask', 'done', 'oops', 'sleep'])
  test(`films ${scene}`, async ($, on) => {
    mock.clock(on, { now: 0 })
    on('command.register', () => ({ value: { command: 'desk-buddy' } }))
    on('session.start', (_, e) => ({ cwd: e.cwd }))
    await $.session.start(START)
    const ui = await $.ui.mount({ ...BAND, surface: 'vscode', props: { ...BAND.props, bodyColumns: 0 } })
    const source = async () => String(((await ui.find({ type: 'Svg' }))?.props as { source?: string } | undefined)?.source ?? '')
    const before = await source()
    await $.command.run({ ...RUN, args: scene })
    const after = await source()
    expect(after === before).toBe(false)
    expect(after.length < 131_072).toBe(true)
    expect(/NaN|undefined|Infinity/.test(after)).toBe(false)
    await ui.unmount()
  })

for (const surface of ['vscode', 'mobile'] as const)
  test(`shows bars and answers buttons on ${surface}`, async ($, on) => {
    const clock = mock.clock(on, { now: 0 })
    on('command.register', () => ({ value: { command: 'desk-buddy' } }))
    on('session.start', (_, e) => ({ cwd: e.cwd }))
    on('session.usage', () => ({ value: FULL as never }))
    await $.session.start(START)
    await clock.advance(1)
    const ui = await $.ui.mount({ ...BAND, surface })
    const source = async () => String(((await ui.find({ type: 'Svg' }))?.props as { source?: string } | undefined)?.source ?? '')
    expect((await ui.find({ type: 'Text', text: '42%' }))?.text).toBeDefined()
    const calm = await source()
    await ui.press({ key: 'feed' })
    const fed = await source()
    expect(fed === calm).toBe(false)
    // A clip that has run out is followed by the next.
    await clock.advance(16_000)
    expect((await source()) === fed).toBe(false)
    await ui.unmount()
  })

test('sends clips to a browser tab on a cloud session', async ($, on) => {
  mock.clock(on, { now: 0 })
  mock.env(on, { CLAUDE_CODE_REMOTE: 'true' })
  on('command.register', () => ({ value: { command: 'desk-buddy' } }))
  on('session.start', (_, e) => ({ cwd: e.cwd }))
  await $.session.start({ ...START, surface: 'desktop' })
  const ui = await $.ui.mount({ ...BAND, surface: 'desktop' })
  expect(await ui.find({ type: 'Client' })).toBe(undefined)
  expect((await ui.find({ type: 'Svg' })) === undefined).toBe(false)
  await ui.unmount()
})
