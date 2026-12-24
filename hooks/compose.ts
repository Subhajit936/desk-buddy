// Puts a place and the little Claude together, in the right order from back to front.
import { paint } from './paint'
import type { Pen, Rig } from './paint'
import { BODY_W, U, clamp, water } from './world'
import type { World } from './world'
import { skipHidden } from './worlds/skip-hidden.mjs'
import type { Block } from './worlds/skip-hidden.mjs'
import { H, LONG, NIGHT, stage } from './worlds/stage.mjs'
import type { Him, Look, Px } from './worlds/stage.mjs'
import { sweepAt } from './when'
import type { View } from './when'

export type Tagged = [number, number, number, number, string, string]
export const clockOf = (ms: number) => (ms / 1000) % LONG

const mixed = (a: string, b: string, m: number) => {
  const part = (c: string, i: number) => Number.parseInt(c.slice(i, i + 2), 16)
  return `#${[1, 3, 5].map(i => Math.round(part(a, i) + (part(b, i) - part(a, i)) * m).toString(16).padStart(2, '0')).join('')}${a.slice(7)}`
}

// Tells him where he waits in this place, what he does there and what carries him.
export const visit = (w: World, look: Look | null, t: number) => {
  w.place = look
  w.clock = t
  if (look === null) {
    w.spot = null
    w.raiseTo = 0
    w.floor = 0
    return
  }
  const s = stage(() => {}, w.W, look, t)
  const isSurfing = (w.mix.surf ?? 0) > 0.05 && w.scene === 'surf'
  w.spot = s.mood()
  w.raiseTo = isSurfing ? 0 : s.raise
  w.floor = s.floor
  w.isWinter = false
}

const himOf = (w: World): Him => {
  const surf = w.held === null && !w.isFlying ? (w.mix.surf ?? 0) : 0
  const isAir = w.held !== null || w.isFlying
  const leg = Math.max(0.3, 2 - w.crouch)
  const walk = isAir || surf > 0.5 ? 0 : clamp(Math.abs(w.vx) / 40, 0, 1)
  const breath = Math.abs(w.vx) < 8 && !isAir ? Math.sin(w.t * (w.look === 'shut' ? 1.7 : 2.8)) * 0.022 : 0
  const squash = w.squash + breath
  return {
    x: w.x, lift: w.y + w.raise + (surf > 0.02 ? (water(w, w.x + BODY_W / 2) + 1) * surf : 0), raise: w.raise,
    lean: w.lean, drop: (2 - leg - walk * Math.abs(Math.sin(w.stride * 2)) * 0.35) * U,
    sx: 1 - squash * 0.7, sy: 1 + squash, fit: w.fit,
    isIdle: w.scene === 'idle' || w.scene === 'think', isAir, isSurf: surf > 0.05,
  }
}

// Him, with what is right behind and in front of him.
export const paintHim = (w: World, look: Look | null, t: number, pen: Pen, isCoarse = false, hasWeather = true) => {
  if (look === null) return paint(w, pen, isCoarse)
  let depth = 19
  let own: Rig | null = null
  const parts = new Map<string, number>()
  const px: Px = (x, top, wide, high, color, tag) => {
    const name = `w-${depth}-${tag}`
    const part = parts.get(name) ?? 0
    parts.set(name, part + 1)
    // What he wears moves with him, as one.
    pen(name, part, depth, x, w.H - top - high, wide, high, color, tag.startsWith('b0') || tag === 'hull' ? own : null)
  }
  const s = stage(px, w.W, look, t)
  const him = { ...himOf(w), isStiff: !hasWeather }
  let done = 0
  const upTo = (n: number) => {
    if (done < 1 && n >= 1) { done = 1; depth = 19; s.behind(him) }
    if (done < 2 && n >= 2) { done = 2; depth = 21.5; s.wear(him) }
  }
  paint(w, (tag, i, z, x, y, wide, high, color, rig) => {
    if (own === null && tag.startsWith('me-')) own = rig
    upTo(z < 20 ? 0 : z < 22 ? 1 : 2)
    pen(tag, i, z, x, y, wide, high, s.isNight && tag.startsWith('me-') ? mixed(color, NIGHT, 0.12) : color, rig)
  }, isCoarse)
  upTo(2)
  depth = 40
  if (hasWeather) s.weather(him)
}

// The scenery behind him, with what cannot be seen left out. A wide window asks for it
// in strips side by side, as each live drawing may only hold so much.
export const scenery = (view: View, ms: number, W: number, isBusy: boolean, from = 0, to = W): Tagged[] => {
  const t = clockOf(ms)
  const draw = (look: Look, left: number, right: number) => {
    const out: Tagged[] = []
    if (right <= left) return out
    const s = stage((x, top, wide, high, color, tag) => {
      const a = Math.max(x, left)
      const b = Math.min(x + wide, right)
      if (b - a < 0.4 || high < 0.4 || top > H || top + high < 0) return
      out.push([a, top, b - a, high, color, tag])
    }, W, look, t)
    s.sky()
    s.land(isBusy)
    return out
  }
  const edge = sweepAt(view, ms, W)
  const list = [...(edge < W && view.was !== null ? draw(view.was, Math.max(edge, from), to) : []), ...draw(view.look, from, Math.min(edge, to))]
  return skipHidden(list as unknown as Block[], W, H) as unknown as Tagged[]
}
