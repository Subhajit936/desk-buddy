import { expect, test } from 'claude-code/testing'

import { CAST, findPet, titleOf } from './pets/cast'
import { BAND, open } from './pets/trial'
import type { Body, On } from './pets/trial'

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
  expect((await say('pet')).text).toMatch(/little Claude is here now[^]*claude, momo, disco, kaku, oops/)
  expect((await say('pet dragon')).text).toMatch(/no "dragon"[^]*claude, momo, disco, kaku, oops/)
  expect((await say('pet here')).text).toMatch(/claude, momo, disco, kaku, oops/)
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


test('everybody in the list comes when called, by the name people see', async ($, on) => {
  const kept = new Map<string, unknown>()
  const { say } = await chat($, on, kept)
  for (const id of CAST) {
    const said = (await say(`pet ${titleOf(id)}`)).text
    expect([said?.startsWith(`${titleOf(id)} is here`), kept.get('pet')]).toEqual([true, id])
    const ui = await $.ui.mount(BAND)
    const seen = []
    for (const key of ['pet', ...CAST]) if ((await ui.find({ type: 'Client', key })) != null) seen.push(key)
    await ui.unmount()
    expect(seen).toEqual([id])
  }
})
test('the wizard is called Oops, and oops is still an action', async ($, on) => {
  expect([findPet('oops'), findPet('wizard'), titleOf('wizard')]).toEqual(['wizard', 'wizard', 'Oops'])
  const { say, who } = await chat($, on, new Map())
  expect((await say('oops')).text).toBe('Claude hit a problem')
  expect(await who()).toBe('claude')
  await say('pet oops')
  expect((await say('oops')).text).toBe('Oops hit a problem')
})
for (const surface of ['vscode', 'mobile'] as const)
  test(`each has clips of its own on ${surface}`, async ($, on) => {
    const { say } = await chat($, on, new Map())
    const seen = new Set<string>()
    for (const name of ['claude', 'momo', 'disco', 'kaku', 'oops']) {
      await say(`pet ${name}`)
      const ui = await $.ui.mount({ ...BAND, surface })
      const svg = await ui.find({ type: 'Svg' })
      expect(svg?.props.alt).toBe(`${name === 'claude' ? 'Claude' : name[0]?.toUpperCase() + name.slice(1)} is hanging out`)
      seen.add(String(svg?.props.source))
      await ui.unmount()
    }
    expect(seen.size).toBe(5)
  })
