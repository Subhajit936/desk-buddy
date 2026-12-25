import { expect, test } from 'claude-code/testing'

import { shoot } from './film'
import { NAMES } from './when'
import { VERSIONS } from './worlds/fingerprint'

for (const place of NAMES) VERSIONS.forEach(([time, wx], i) => {
  const scene = ['idle', 'run', 'search', 'surf', 'done', 'idle', 'surf', 'run'][i] as string
  test(`films ${scene} in the ${place}, ${time}, ${wx}`, () => {
    const film = shoot(null, { scene, stamp: 1, isWinter: false, W: i % 2 === 0 ? 760 : 1100, now: 25_000, act: null, actStamp: 0, look: { place, time, wx }, helpers: 0 })
    expect(film.svg.length < 131_072).toBe(true)
    expect(/NaN|undefined|Infinity/.test(film.svg)).toBe(false)
    expect(film.lastsMs > 1500).toBe(true)
  })
})
