import { expect, mock, test } from 'claude-code/testing'

import { forget, keyOf, waitFor } from './mend'
import { createPace, isDue } from './pace'

const drawn = (ms: number, gap: number, secs: number) => {
  const p = createPace(0)
  let n = 0
  for (let now = gap; now <= secs * 1000; now += gap) if (isDue(p, now, ms)) n += 1
  return n / secs
}
test('draws at full speed on a computer that keeps up', () => {
  expect(drawn(16, 16, 10) > 60).toBe(true)
  expect(drawn(16, 33, 10) > 29).toBe(true)
  expect(drawn(50, 50, 10) > 19).toBe(true)
})
test('draws far less when it is called late', () => {
  expect(drawn(16, 120, 10) < 4).toBe(true)
  expect(drawn(50, 200, 10) < 4).toBe(true)
  expect(drawn(16, 1500, 30) > 0.5).toBe(true)
})
test('is back at full speed soon after', () => {
  const p = createPace(0)
  let now = 0
  for (let i = 0; i < 20; i += 1) { now += 300; isDue(p, now, 16) }
  let n = 0
  for (let i = 0; i < 60; i += 1) { now += 16; isDue(p, now, 16) }
  for (let i = 0; i < 60; i += 1) { now += 16; if (isDue(p, now, 16)) n += 1 }
  expect(n).toBe(60)
})
test('comes back soon at first, then after longer and longer', () => {
  forget()
  const waits = []
  for (let i = 0, now = 1000; i < 7; i += 1, now += 60_000) waits.push(waitFor(now))
  expect(waits).toEqual([3_000, 10_000, 30_000, 120_000, 600_000, 600_000, 600_000])
  expect(waitFor(1000 + 6 * 60_000 + 16 * 60_000)).toBe(3_000)
  forget()
})
test('a drawing made anew has a name of its own', () => {
  expect([keyOf('pet', 0), keyOf('pet', 1), keyOf('scenery-0-2', 2)]).toEqual(['pet', 'pet~1', 'scenery-0-2~2'])
})
test('a chat left open over the update is drawn as before', async ($, on) => {
  mock.clock(on)
  on('command.register', () => ({ value: { command: 'desk-buddy' } }))
  on('session.start', (_, e) => ({ cwd: e.cwd }))
  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })
  const ui = await $.ui.mount({
    plugin: 'desk-buddy', component: 'AbovePrompt', requestId: 'above-prompt', surface: 'desktop',
    props: { hasSurvey: false, isCollapsed: false, isWorking: true, maxRows: 20, bodyColumns: 80, scroll: { offset: 0, bodyRows: 20 }, view: {} },
  })
  expect(await ui.find({ type: 'Client', key: 'pet' })).toBeDefined()
  expect(await ui.find({ type: 'Client', key: 'scenery-0-2' })).toBeDefined()
  await ui.unmount()
})
