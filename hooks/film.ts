// VS Code and the phone take pictures, not a live drawing. So the same world is
// played ahead for some seconds and recorded as one animated SVG; the next one
// carries on from the very moment the last one is showing.
import { backdrop } from './clip'
import { clockOf, paintHim, visit } from './compose'
import { bends, fillOf, isFlat, num, shape } from './svg'
import { create, feed, pat, reseed, seedNow, step } from './world'
import type { World } from './world'
import { LONG } from './worlds/stage.mjs'
import type { Look } from './worlds/stage.mjs'

export type Act = 'pet' | 'feed' | null
export type Ask = { scene: string; stamp: number; isWinter: boolean; W: number; now: number; act: Act; actStamp: number; look: Look | null; helpers: number }
export type Film = { svg: string; scene: string; W: number; H: number; stamp: number; actStamp: number; isWinter: boolean; madeAt: number; lastsMs: number; from: string; seed: number; look: string }

export const STAGE_H = 80
const FPS = 30
const SUB = 2
const DT = 1 / FPS / SUB
// A calm world needs new footage less often.
const LENGTHS: Record<string, [number, number]> = { sleep: [16, 22], idle: [10, 15], surf: [3, 4.5], run: [4, 6.5], crew: [5, 8], write: [6, 9] }
const TAIL_S = 2
// The apps refuse a picture past 131072 characters.
const MOST = 118_000

type Track = { color: string; x: number[]; y: number[]; w: number[]; h: number[] }
type Unit = { tag: string; z: number; rig: string; tracks: Map<string, Track> }

type Span = { from: number; to: number; last: number }
const clock = (s: Span) =>
  `${s.from > 0 ? ` begin="${num(s.from / FPS, 1000)}s"` : ''} dur="${num((s.to - s.from) / FPS, 1000)}s" fill="freeze"`

// One or two channels sharing their moments, as SMIL values.
const run = (channels: readonly (readonly number[])[], s: Span, slack: number, places: number) => {
  const cut = channels.map(c => c.slice(s.from, s.to + 1))
  const n = s.to - s.from
  const keys = [...new Set(cut.flatMap(c => bends(c, slack)))].sort((a, b) => a - b)
  const isSparse = keys.length < n * 0.55
  const list = isSparse ? keys : Array.from({ length: n + 1 }, (_, i) => i)
  const values = list.map(k => cut.map(c => num(c[k] as number, places)).join(' ')).join(';')
  const times = isSparse ? ` keyTimes="${list.map(k => (k === 0 ? '0' : k === n ? '1' : num(k / n, 10000))).join(';')}"` : ''
  return ` values="${values}"${times}/>`
}

const move = (x: readonly number[], y: readonly number[], s: Span, slack: number) =>
  isFlat(x, 0.1) && isFlat(y, 0.1) ? '' : `<animateTransform attributeName="transform" type="translate"${clock(s)}${run([x, y], s, slack, 10)}`

const drawUnit = (unit: Unit, last: number, loose: number): { moving: string; still: string } => {
  // Specks live for a moment: a rough path is enough.
  const isSpeck = /^(bit|wind)-/.test(unit.tag)
  const slack = isSpeck ? loose * 4 : /^(sea|foam)-/.test(unit.tag) ? loose * 2.5 : loose
  const all = [...unit.tracks.values()]
  let from = last
  let to = 0
  for (const t of all) t.w.forEach((n, i) => { if (n > 0) { if (i < from) from = i; if (i > to) to = i } })
  if (from > to) return { moving: '', still: '' }
  const isWhole = from === 0 && to === last
  const span: Span = { from: Math.max(0, from - 1), to: Math.min(last, to + 1), last }

  if (isSpeck) {
    // Parked out of sight, and back there once its moment has passed.
    let big = from
    const x: number[] = []
    const y: number[] = []
    const lead = all[0]!
    for (let i = from; i <= to; i += 1) {
      x[i] = lead.x[i] ?? x[i - 1]!
      y[i] = lead.y[i] ?? y[i - 1]!
      if ((lead.w[i] ?? 0) > (lead.w[big] ?? 0)) big = i
    }
    const own: Span = { from, to: Math.max(to, from + 1), last }
    if (to === from) { x[from + 1] = x[from]!; y[from + 1] = y[from]! }
    const body = shape(all.map(t => [t.x[big]! - lead.x[big]!, t.y[big]! - lead.y[big]!, t.w[big]!, t.h[big]!, t.color]))
    const path = `<animateTransform attributeName="transform" type="translate"${clock(own).replace(' fill="freeze"', '')}${run([x, y], own, slack, 10)}`
    return { moving: `<g transform="translate(0 -99)">${path}${body}</g>`, still: '' }
  }

  // Does the whole thing only slide and grow, as one piece?
  const left: number[] = []
  const top: number[] = []
  const wide: number[] = []
  const high: number[] = []
  let ref = from
  for (let i = 0; i <= last; i += 1) {
    let a = Infinity, b = Infinity, c = -Infinity, d = -Infinity
    for (const t of all) {
      if (!((t.w[i] ?? 0) > 0)) continue
      a = Math.min(a, t.x[i]!); b = Math.min(b, t.y[i]!); c = Math.max(c, t.x[i]! + t.w[i]!); d = Math.max(d, t.y[i]! + t.h[i]!)
    }
    const isGone = a === Infinity
    left[i] = isGone ? (left[i - 1] ?? NaN) : a
    top[i] = isGone ? (top[i - 1] ?? NaN) : b
    wide[i] = isGone ? 0 : c - a
    high[i] = isGone ? 0 : d - b
    if (!isGone && wide[i]! * high[i]! > wide[ref]! * high[ref]!) ref = i
  }
  for (let i = 0; i < from; i += 1) { left[i] = left[from]!; top[i] = top[from]! }
  const w0 = wide[ref]!
  const h0 = high[ref]!
  const sx = wide.map(n => n / w0)
  const sy = high.map(n => n / h0)
  const isRigid = all.every(t => (t.w[ref] ?? 0) > 0) && all.every(t => {
    const ax = t.x[ref]! - left[ref]!
    const ay = t.y[ref]! - top[ref]!
    for (let i = from; i <= to; i += 1) {
      if (wide[i] === 0) continue
      if (!((t.w[i] ?? 0) > 0)) { if (t.w[ref]! * sx[i]! > 0.8 && t.h[ref]! * sy[i]! > 0.8) return false; continue }
      if (Math.abs(left[i]! + ax * sx[i]! - t.x[i]!) > 0.7 || Math.abs(top[i]! + ay * sy[i]! - t.y[i]!) > 0.7) return false
      if (Math.abs(t.w[ref]! * sx[i]! - t.w[i]!) > 0.7 || Math.abs(t.h[ref]! * sy[i]! - t.h[i]!) > 0.7) return false
    }
    return true
  })
  let still = ''
  if (from === 0) still = shape(all.filter(t => (t.w[0] ?? 0) > 0).map(t => [t.x[0]!, t.y[0]!, t.w[0]!, t.h[0]!, t.color]))

  if (isRigid) {
    const isSized = isWhole && isFlat(sx, 0.02) && isFlat(sy, 0.02)
    const slide = move(left, top, span, slack)
    const spot = (x: number, y: number) => shape(all.map(t => [t.x[ref]! - left[ref]! + x, t.y[ref]! - top[ref]! + y, t.w[ref]!, t.h[ref]!, t.color]))
    if (isSized && slide === '') return { moving: spot(left[0]!, top[0]!), still }
    const grow = isSized ? '' : `<animateTransform attributeName="transform" type="scale"${clock(span)}${run([sx, sy], span, 0.025, 100)}`
    const body = grow === '' ? spot(0, 0) : `<g transform="scale(${num(sx[0]!, 100)} ${num(sy[0]!, 100)})">${grow}${spot(0, 0)}</g>`
    return { moving: `<g transform="translate(${num(left[0]!)} ${num(top[0]!)})">${slide}${body}</g>`, still }
  }

  let moving = ''
  // Parts that keep their size and move as one are one piece, whatever the rest does.
  const pieces = new Map<string, Track[]>()
  const single: Track[] = []
  for (const t of all) {
    let isSteady = isFlat(t.w, 0.3) && isFlat(t.h, 0.3)
    for (let i = 0; isSteady && i <= last; i += 1) if (!((t.w[i] ?? 0) > 0)) isSteady = false
    if (!isSteady) { single.push(t); continue }
    let how = ''
    for (let i = 0; i <= last; i += 3) how += `${Math.round((t.x[i]! - t.x[0]!) * 2)},${Math.round((t.y[i]! - t.y[0]!) * 2)};`
    pieces.set(how, [...(pieces.get(how) ?? []), t])
  }
  for (const list of pieces.values()) {
    const lead = list[0]!
    const slide = move(lead.x.map(v => v - lead.x[0]!), lead.y.map(v => v - lead.y[0]!), span, slack)
    moving += `<g>${slide}${shape(list.map(t => [t.x[0]!, t.y[0]!, t.w[0]!, t.h[0]!, t.color]))}</g>`
  }
  for (const t of single) {
    let first = 0
    while (first < last && t.w[first] === undefined) first += 1
    const c = { x: [] as number[], y: [] as number[], width: [] as number[], height: [] as number[] }
    let seenFrom = last
    let seenTo = 0
    for (let i = 0; i <= last; i += 1) {
      const isOn = (t.w[i] ?? 0) > 0
      if (isOn) { if (i < seenFrom) seenFrom = i; seenTo = i }
      c.x[i] = t.x[i] ?? c.x[i - 1] ?? t.x[first]!
      c.y[i] = t.y[i] ?? c.y[i - 1] ?? t.y[first]!
      c.width[i] = isOn ? t.w[i]! : 0
      c.height[i] = isOn ? t.h[i]! : (c.height[i - 1] ?? t.h[first]!)
    }
    if (seenFrom > seenTo) continue
    const own: Span = { from: Math.max(0, seenFrom - 1), to: Math.min(last, seenTo + 1), last }
    let attrs = ''
    let inner = ''
    for (const [name, v] of Object.entries(c)) {
      attrs += ` ${name}="${num(v[0]!)}"`
      if (!isFlat(v, 0.1)) inner += `<animate attributeName="${name}"${clock(own)}${run([v], own, slack, 10)}`
    }
    moving += `<rect${attrs}${fillOf(t.color)}${inner === '' ? '/>' : `>${inner}</rect>`}`
  }
  return { moving, still }
}

// One step of time for him, and for the place he is in.
const live = (w: World) => {
  if (w.place !== null) visit(w, w.place, (w.clock + DT) % LONG)
  step(w, DT)
}

const develop = (w: World, seconds: number, slack: number, rough: number) => {
  const { W, H, place } = w
  const n = Math.round(seconds * FPS)
  const scene = place === null ? null : backdrop(place, W, w.clock, n / FPS, w.scene !== 'idle', rough)
  const units = new Map<string, Unit>()
  const rigs = new Map<string, { z: number; x: number[]; y: number[] }>()
  const spots = new Map<string, { x: number; turn: number }>()
  const speeds: number[] = []
  // A jump across the stage is a new thing, not a very fast one.
  const nameOf = (id: string, x: number) => {
    const had = spots.get(id)
    const turn = had === undefined ? 0 : Math.abs(had.x - x) > 90 ? had.turn + 1 : had.turn
    spots.set(id, { x, turn })
    return `${id}#${turn}`
  }
  for (let i = 0; i <= n; i += 1) {
    if (i > 0) for (let k = 0; k < SUB; k += 1) live(w)
    speeds.push(Math.abs(w.vx) + w.y * 4)
    let tag = ''
    let name = ''
    paintHim(w, place, w.clock, (ownTag, part, z, x, y, wide, high, color, rig) => {
      let owner = ''
      if (rig !== null) {
        owner = nameOf(rig.id, rig.x)
        const r = rigs.get(owner) ?? { z, x: [], y: [] }
        if (!rigs.has(owner)) rigs.set(owner, r)
        r.x[i] = rig.x
        r.y[i] = H - rig.y
      }
      if (part === 0 || ownTag !== tag) {
        tag = ownTag
        name = rig === null ? nameOf(ownTag, x) : `${owner}/${ownTag}`
      }
      const isSeen = wide >= 0.4 && high >= 0.4 && x < W && x + wide > 0 && y < H && y + high > 0
      if (!isSeen && !units.has(name)) return
      const unit: Unit = units.get(name) ?? { tag, z, rig: owner, tracks: new Map() }
      if (!units.has(name)) units.set(name, unit)
      const key = part + color
      const t = unit.tracks.get(key) ?? { color, x: [], y: [], w: [], h: [] }
      if (!unit.tracks.has(key)) {
        if (!isSeen) return
        unit.tracks.set(key, t)
      }
      t.x[i] = rig === null ? x : x - rig.x
      t.y[i] = rig === null ? H - y - high : rig.y - y - high
      t.w[i] = isSeen ? wide : 0
      t.h[i] = isSeen ? high : 0
    }, true, false)
  }
  const fill = (v: number[]) => {
    const first = v.findIndex(p => p !== undefined)
    for (let i = 0; i <= n; i += 1) v[i] = v[i] ?? v[i - 1] ?? v[first]!
    return v
  }
  let still = ''
  let moving = ''
  const isDone = new Set<string>()
  const ordered = [...units.values()].sort((a, b) => a.z - b.z)
  for (const unit of ordered) {
    if (unit.rig === '') {
      const made = drawUnit(unit, n, slack)
      moving += made.moving
      still += made.still
      continue
    }
    if (isDone.has(unit.rig)) continue
    isDone.add(unit.rig)
    const rig = rigs.get(unit.rig)!
    const x = fill(rig.x)
    const y = fill(rig.y)
    const made = ordered.filter(u => u.rig === unit.rig).map(u => drawUnit(u, n, slack * (u.tag.endsWith('slant') ? 1.6 : 0.8)))
    const spot = `transform="translate(${num(x[0]!)} ${num(y[0]!)})"`
    moving += `<g ${spot}>${move(x, y, { from: 0, to: n, last: n }, slack)}${made.map(m => m.moving).join('')}</g>`
    still += `<g ${spot}>${made.map(m => m.still).join('')}</g>`
  }
  if (scene !== null) {
  }
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}"><style>.s{display:none}@media(prefers-reduced-motion:reduce){.m{display:none}.s{display:inline}}</style>` +
    `${scene?.behind ?? ''}<g class="m">${moving}</g><g class="s">${still}</g>${scene?.front ?? ''}</svg>`
  return { svg, speeds, scenery: scene === null ? 0 : scene.behind.length + scene.front.length }
}

const play = (film: Film, now: number): World => {
  const w = JSON.parse(film.from) as World
  reseed(film.seed)
  const steps = Math.min(Math.round((Math.max(0, now - film.madeAt) / 1000) / DT), (film.lastsMs / 1000 + TAIL_S) / DT)
  for (let i = 0; i < steps; i += 1) live(w)
  return w
}

export const isStale = (film: Film | null, ask: Ask) =>
  film === null || film.scene !== ask.scene || film.look !== JSON.stringify(ask.look) || film.stamp !== ask.stamp || film.W !== ask.W || film.isWinter !== ask.isWinter || film.actStamp !== ask.actStamp || ask.now - film.madeAt >= film.lastsMs

export const shoot = (last: Film | null, ask: Ask): Film => {
  const w = last === null ? create(ask.W, STAGE_H) : play(last, ask.now)
  w.W = ask.W
  w.x = Math.min(w.x, ask.W - 60)
  w.isWinter = ask.isWinter
  w.isCoarse = true
  w.helpers = ask.helpers
  visit(w, ask.look, clockOf(ask.now))
  // The first clip of a place finds him already in his spot.
  if (last === null && w.spot !== null) w.x = Math.max(8, Math.min(ask.W - 60, w.spot.x))
  if (last === null || w.scene !== ask.scene) {
    w.scene = ask.scene
    w.since = w.t
    w.callX = null
  }
  if (last !== null && last.actStamp !== ask.actStamp) {
    if (ask.act === 'pet') pat(w)
    if (ask.act === 'feed') feed(w)
  }
  const from = JSON.stringify(w)
  const seed = seedNow()
  let [least, most] = LENGTHS[ask.scene] ?? [7, 11]
  if (ask.look !== null && ask.scene !== 'idle' && ask.scene !== 'sleep') { least = Math.min(least, 4); most = Math.min(most, 5.5) }
  let slack = 0.3
  let rough = ask.W > 900 ? 2 : 1
  let made = develop(w, most + TAIL_S, slack, rough)
  for (let tries = 0; made.svg.length > MOST && tries < 5; tries += 1) {
    // Straight to the length that fits, not down by small steps. The scenery takes
    // its share whatever the length, he takes his by the second.
    const room = Math.max(0.12, (MOST * 0.92 - made.scenery * 0.8) / Math.max(1, made.svg.length - made.scenery))
    const less = Math.min(0.85, made.scenery === 0 ? (MOST / made.svg.length) * 0.85 : room)
    least *= less
    most = Math.max(least + 0.5, (most + TAIL_S) * less - TAIL_S)
    slack += tries === 0 && ask.look !== null ? 0.35 : 0.05
    if (tries > 0) rough = Math.min(4, rough * 2)
    reseed(seed)
    made = develop(JSON.parse(from) as World, most + TAIL_S, slack, rough)
  }
  // Cut where he is nearly still, so the change of footage cannot be seen.
  let cut = Math.round(least * FPS)
  for (let i = cut; i < Math.round(most * FPS); i += 1) if ((made.speeds[i] ?? 0) < (made.speeds[cut] ?? 0)) cut = i
  return { svg: made.svg, scene: ask.scene, W: ask.W, H: STAGE_H, stamp: ask.stamp, actStamp: ask.actStamp, isWinter: ask.isWinter, madeAt: ask.now, lastsMs: Math.round((cut / FPS) * 1000), from, seed, look: JSON.stringify(ask.look) }
}
