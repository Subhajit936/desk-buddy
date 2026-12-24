// A short number for what a scene looks like, so a test can tell when a drawing changed.
import { clockOf, paintHim, scenery, visit } from '../compose'
import { create } from '../world'
import { LONG, T } from './stage.mjs'
import type { Look } from './stage.mjs'

export const VERSIONS = [['morning', 'clear'], ['day', 'clear'], ['evening', 'clear'], ['night', 'clear'], ['day', 'rain'], ['night', 'rain'], ['day', 'storm'], ['night', 'storm']] as const

export const fingerprint = (look: Look): string => {
  let hash = 2166136261
  const add = (n: number) => { hash = Math.imul(hash ^ (n & 0xffff), 16777619) >>> 0 }
  for (const W of [200, 760]) for (let i = 0; i < 4; i += 1) {
    const t = (i / 4) * LONG + 0.31
    const w = create(W, 80)
    visit(w, look, clockOf(t * 1000))
    const { spot } = w
    if (spot === null) return 'nowhere'
    Object.assign(w, { ...spot, look: spot.look, t: (t % T) + 1e-4, settled: 1, fit: 1, raise: w.raiseTo, mix: {} })
    const put = (x: number, top: number, wide: number, high: number, color: string) => {
      if (!/^#[0-9a-f]{6}([0-9a-f]{2})?$/i.test(color)) throw new Error(`not a colour: ${color}`)
      for (const v of [x, top, wide, high]) add(Math.round(v * 4 + 4000))
      add(Number.parseInt(color.slice(1, 5), 16))
      add(Number.parseInt(color.slice(3, 7), 16))
    }
    for (const [x, top, wide, high, color] of scenery({ look, was: look, since: -1e6 }, t * 1000, W, false)) put(x, top, wide, high, color)
    paintHim(w, look, w.clock, (_tag, _part, _z, x, y, wide, high, color) => put(x, 80 - y - high, wide, high, color))
  }
  return hash.toString(16)
}
