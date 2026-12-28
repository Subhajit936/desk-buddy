// Puts a character into a place: what carries it, and what is in front of it. The
// scenery behind is drawn by itself, just as it is for the little Claude.
import { NIGHT, T, stage } from '../worlds/stage.mjs'
import type { Him, Look } from '../worlds/stage.mjs'
import { sweepAt } from '../when'
import type { View } from '../when'
import { STAGE, wayOf } from './walk'
import type { Paint, Walker } from './walk'

export type Block = [x: number, y: number, w: number, h: number, color: string]
const NOBODY: Him = { x: -900, lift: 0, raise: 0, lean: 0, drop: 0, sx: 1, sy: 1, fit: 0, isIdle: false, isAir: false, isSurf: false }
const REACH = 112 // to either side: as far as any drawing goes

// The boat rides lower in the water with these passengers, as most of them fill the stage.
const LOW = 4
const boatOf = (w: Walker, raise: number): Him => ({ ...NOBODY, x: Math.round(w.x) - 24, raise: raise - LOW, lift: raise - LOW })
export const isAboard = (w: Walker) => w.isBoat && (w.move !== 'surf' || w.trip !== null || w.held !== null || w.isFlying)

export const ROCK_S = T / 2 // the water repeats itself after so long
export const riseOf = (look: Look | null, W: number, t: number) =>
  look?.place === 'sea' ? 2 + 2 * Math.sin((t / T) * Math.PI * 4) : look?.place === 'open' ? Math.max(0, 3 + (stage(() => {}, W, look, t).raise - 17) * 0.7) : 0
export const board = (w: Walker, look: Look | null, t: number) => {
  w.isBoat = look?.place === 'open'
  w.afloat = riseOf(look, w.W, t)
}
export const boatRise = (look: Look, W: number, t: number) => stage(() => {}, W, look, t).raise

const catching = (keep: Block[]) => (x: number, y: number, w: number, h: number, color: string) => { if (w >= 0.4 && h >= 0.4) keep.push([x, y, w, h, color]) }

// The sail, behind him.
export const mast = (w: Walker, look: Look | null, t: number): Block[] => {
  const out: Block[] = []
  if (look === null || !isAboard(w)) return out
  const s = stage(catching(out), w.W, look, t)
  s.carry(boatOf(w, s.raise), 'mast')
  return out
}
export const hull = (w: Walker, look: Look | null, t: number): Block[] => {
  const out: Block[] = []
  if (look === null || !isAboard(w)) return out
  const s = stage(catching(out), w.W, look, t)
  s.carry(boatOf(w, s.raise), 'hull')
  return out
}

// The nearest water, the rain, the clouds and the snow, over the whole width.
export const weather = (look: Look, W: number, t: number): Block[] => {
  const out: Block[] = []
  const s = stage(catching(out), W, look, t)
  s.near()
  s.weather(NOBODY)
  return out
}
// The same for a moment's change of scene, and for one strip of the window.
export const weatherIn = (view: View, ms: number, W: number, t: number, from: number, to: number): Block[] => {
  const edge = sweepAt(view, ms, W)
  const cut = (list: Block[], a: number, b: number) => list.flatMap(([x, y, w, h, color]): Block[] => {
    const left = Math.max(x, a)
    const right = Math.min(x + w, b)
    return right - left >= 0.4 && y < STAGE && y + h > 0 ? [[left, y, right - left, h, color]] : []
  })
  return [
    ...(edge < W && view.was !== null ? cut(weather(view.was, W, t), Math.max(edge, from), to) : []),
    ...cut(weather(view.look, W, t), from, Math.min(edge, to)),
  ]
}

// That layer lies behind him, so that he hears the pointer. What crosses him is drawn once more, on top.
export const over = (w: Walker, look: Look | null, t: number, paint: Paint) => {
  if (look === null) return
  const out: Block[] = []
  const s = stage(catching(out), w.W, look, t)
  s.near()
  const water = out.length
  s.weather(NOBODY)
  const { side, tall } = wayOf(w.who)
  out.forEach(([x, y, wide, high, color], i) => {
    if (i < water) {
      const left = Math.max(x, w.x - REACH)
      const right = Math.min(x + wide, w.x + REACH)
      if (right - left >= 0.4) paint(left, y, right - left, high, color)
    } else if (wide < 60 && x < w.x + side && x + wide > w.x - side && y + high > STAGE - tall && y < STAGE) paint(x, y, wide, high, color)
  })
}

// At night everybody is a shade bluer.
const dark = new Map<string, string>()
export const tint = (look: Look | null) => (color: string) => {
  if (look?.time !== 'night' || color.length > 7) return color
  let to = dark.get(color)
  if (to === undefined) {
    const part = (c: string, i: number) => Number.parseInt(c.slice(i, i + 2), 16)
    to = `#${[1, 3, 5].map(i => Math.round(part(color, i) + (part(NIGHT, i) - part(color, i)) * 0.12).toString(16).padStart(2, '0')).join('')}`
    dark.set(color, to)
  }
  return to
}
