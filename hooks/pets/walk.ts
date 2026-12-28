// How a chubby character gets about: it stands and acts where it is, and rolls from
// place to place. Everything is in pixels, y up from the floor, x between the feet.
import { ART } from '../art'
import { FPS, FRAMES, holds, stillFrame } from './player.mjs'
import type { Art, Options } from './player.mjs'

export type Bit = { x: number; y: number; vx: number; vy: number; age: number; life: number; size: number; color: string; fall: number }
// From one spot to another in whole rolls, so it always ends on its feet.
export type Trip = { x0: number; x1: number; r0: number; r1: number; from: number; secs: number; flip: boolean; isCut: boolean; then: 'dance' | 'dizzy' | null }
export type Walker = {
  t: number; W: number; seed: number; scene: string; stamp: number; helpers: number
  x: number; y: number; vx: number; vy: number
  move: string; since: number; base: number
  trip: Trip | null
  isFlying: boolean; isRolling: boolean; isWild: boolean; turn: number; flip: boolean
  held: { dx: number; dy: number; fromX: number; fromY: number; isMoved: boolean; since: number } | null
  cursor: { x: number; y: number } | null; trail: { x: number; y: number; t: number }[]
  isOver: boolean; hopAt: number
  danceUntil: number; dizzyUntil: number; awakeUntil: number; restUntil: number; pokes: number; pokedAt: number
  bits: Bit[]; treat: { x: number; since: number } | null
}

export const STAGE = 80
export const FLOOR = 78 // from the top of the stage
export const SWAY_S = 8
const SIDE = 30 // half of him, with a little air
const CEILING = 14 // his hood may touch the top of the stage, not leave it
const ROLL_PX = 170
const ROLL_S = 0.85
const GRAVITY = 1100
// Specks and lines that may be cut off at the edge of the window.
const LOOSE = /^(shadow|confetti|code|speed lines|dust|steam|spray|stars)$/
const BUSY_HANDS = [5, 6, 7, 8, 9, 10, 9, 8, 7, 6] // arms up, feet off the floor

const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v))
const rand = (w: Walker) => {
  w.seed = (w.seed * 16807) % 2147483647
  return w.seed / 2147483647
}

// How far a whole move reaches to either side, and up.
export type Reach = { left: number; right: number; top: number }
const reaches = new WeakMap<Art, Map<string, Reach>>()
export const reachOf = (ch: Art, move: string): Reach => {
  let all = reaches.get(ch)
  if (all === undefined) reaches.set(ch, (all = new Map()))
  let r = all.get(move)
  if (r !== undefined) return r
  r = { left: -SIDE, right: SIDE, top: 0 }
  for (const frame of ch.f[move] ?? [])
    for (let i = 0; i < frame.length; i += 3) {
      const part = ch.p[frame[i] as number]
      if (part === undefined || LOOSE.test(ch.n[part[0]] ?? '')) continue
      const x = frame[i + 1] as number
      r.left = Math.min(r.left, x)
      r.right = Math.max(r.right, x + part[1])
      r.top = Math.max(r.top, -(frame[i + 2] as number))
    }
  all.set(move, r)
  return r
}
// Where he can stand so that the whole move is in the window. One too wide for it is centred on him.
export const roomFor = (ch: Art, move: string, W: number): [number, number] => {
  const { left, right } = reachOf(ch, move)
  if (right - left <= W) return [-left, W - right]
  const feet = holds(ch, move, 0)
  const mid = W / 2 - (feet.leftFoot.x + feet.rightFoot.x) / 2
  return [mid, mid]
}

export const createWalker = (W: number, seed = 7): Walker => ({
  t: 0, W, seed, scene: 'idle', stamp: 0, helpers: 0,
  x: Math.min(90, W / 2), y: 0, vx: 0, vy: 0, move: 'idle', since: 0, base: W / 2,
  trip: null, isFlying: false, isRolling: false, isWild: false, turn: 0, flip: false,
  held: null, cursor: null, trail: [], isOver: false, hopAt: -9,
  danceUntil: 0, dizzyUntil: 0, awakeUntil: 0, restUntil: 5, pokes: 0, pokedAt: -9, bits: [], treat: null,
})

const spray = (w: Walker, n: number, make: () => Partial<Bit>) => {
  for (let i = 0; i < n && w.bits.length < 60; i += 1)
    w.bits.push({ x: 0, y: 0, vx: 0, vy: 0, age: 0, life: 0.6, size: 3, color: '#8B8F98', fall: 0, ...make() })
}
const dust = (w: Walker, n: number) =>
  spray(w, n, () => ({ x: w.x + (rand(w) - 0.5) * 44, y: 1, vx: (rand(w) - 0.5) * 110, vy: 20 + rand(w) * 45, life: 0.3 + rand(w) * 0.25, size: 2 + Math.round(rand(w) * 2), fall: 90 }))
// Beside him, as there is no room above his hood.
const love = (w: Walker, n: number) =>
  spray(w, n, () => {
    const side = w.bits.length % 2 === 0 ? 1 : -1
    return { x: w.x + side * (30 + rand(w) * 16) - 5, y: 26 + rand(w) * 14, vx: side * (4 + rand(w) * 12), vy: 24 + rand(w) * 14, life: 1.1, size: 2, color: 'heart' }
  })

export const progress = (trip: Trip, t: number) => {
  const u = clamp((t - trip.from) / trip.secs, 0, 1)
  if (trip.isCut) return 1 - (1 - u) ** 1.3
  const a = Math.min(0.3, 0.2 / trip.secs)
  const v = 1 / (1 - a)
  return u < a ? (v * u * u) / (2 * a) : u > 1 - a ? 1 - (v * (1 - u) * (1 - u)) / (2 * a) : v * (u - a / 2)
}
export const rollAt = (trip: Trip, t: number) => trip.r0 + (trip.r1 - trip.r0) * progress(trip, t)

export const go = (w: Walker, to: number, then: Trip['then'] = null, pace = 1) => {
  const far = Math.abs(to - w.x)
  const rolls = Math.max(1, Math.round(far / ROLL_PX))
  w.trip = { x0: w.x, x1: to, r0: 0, r1: rolls, from: w.t, secs: Math.max(0.55, rolls * ROLL_S * pace * (far < 90 ? 0.75 : 1)), flip: to < w.x, isCut: false, then }
}
// Something new to do: he comes out of this roll and stops there.
const stopSoon = (w: Walker) => {
  const { trip } = w
  if (trip === null || trip.isCut || trip.then !== null) return
  const at = rollAt(trip, w.t)
  const end = Math.min(trip.r1, Math.ceil(at + 0.05))
  const share = (end - trip.r0) / (trip.r1 - trip.r0)
  w.trip = { ...trip, x0: w.x, x1: trip.x0 + (trip.x1 - trip.x0) * share, r0: at, r1: end, from: w.t, secs: Math.max(0.12, (end - at) / 1.7), isCut: true }
}

export const act = (w: Walker, scene: string, stamp: number) => {
  if (w.scene === scene && w.stamp === stamp) return
  const isAgain = w.scene === scene
  w.scene = scene
  w.stamp = stamp
  if (scene !== 'run' && !isAgain) stopSoon(w)
  if (!isAgain && scene !== 'idle') w.danceUntil = 0
  if (scene === 'oops' && w.move === 'oops') w.since = w.t
  if (scene === 'idle') w.restUntil = w.t + 4 + rand(w) * 5
}

const sceneOf = (w: Walker) => (w.scene === 'sleep' && w.t < w.awakeUntil ? 'idle' : w.scene)
const play = (w: Walker, move: string) => {
  if (w.move === move) return
  w.move = move
  w.since = w.t
  w.base = w.x
}

export const swayOf = (ch: Art, W: number) => {
  const [lo, hi] = roomFor(ch, 'surf', W)
  return clamp((hi - lo) / 2, 0, 46)
}
export const surfAt = (ch: Art, w: Walker) => {
  const sway = swayOf(ch, w.W)
  const [lo, hi] = roomFor(ch, 'surf', w.W)
  return clamp(w.base, lo + sway, hi - sway) + sway * Math.sin(((w.t - w.since) / SWAY_S) * Math.PI * 2)
}

const fly = (w: Walker, dt: number) => {
  w.vy -= GRAVITY * dt
  w.x += w.vx * dt
  w.y += w.vy * dt
  w.turn += ((w.vx * dt) / 157) * (w.flip ? -1 : 1)
  const lo = Math.min(SIDE, w.W / 2)
  const hi = w.W - lo
  if (w.x < lo || w.x > hi) {
    w.x = clamp(w.x, lo, hi)
    w.vx *= -0.62
    dust(w, 5)
  }
  if (w.y > CEILING) { w.y = CEILING; w.vy = -Math.abs(w.vy) * 0.35 }
  if (w.y <= 0) {
    const hit = -w.vy
    w.y = 0
    if (hit > 60) dust(w, 6)
    w.vy = hit > 110 ? hit * 0.55 : 0
    w.vx *= hit > 110 ? 0.86 : Math.exp(-2.2 * dt)
  }
  if (w.y > 0 || w.vy > 0) return
  if (!w.isRolling) { w.isFlying = false; return }
  if (Math.abs(w.vx) > 200) return
  // Slow enough: one last roll, back onto his feet.
  w.isFlying = false
  const ahead = (w.vx >= 0 ? 1 : -1) * (w.flip ? -1 : 1)
  const end = ahead > 0 ? Math.ceil(w.turn + 0.1) : Math.floor(w.turn - 0.1)
  const rest = Math.abs(end - w.turn)
  w.trip = { x0: w.x, x1: clamp(w.x + Math.sign(w.vx) * rest * 110, lo, hi), r0: w.turn, r1: end, from: w.t, secs: Math.max(0.15, rest * 0.75), flip: w.flip, isCut: true, then: w.isWild ? 'dizzy' : null }
}

const walk = (w: Walker, ch: Art) => {
  const { trip } = w
  let ended = w.t
  if (trip !== null) {
    w.x = trip.x0 + (trip.x1 - trip.x0) * progress(trip, w.t)
    if (w.t - trip.from < trip.secs) return
    w.trip = null
    ended = trip.from + trip.secs
    if (w.treat !== null) {
      const { x } = w.treat
      w.treat = null
      spray(w, 9, () => ({ x, y: 14, vx: (rand(w) - 0.5) * 130, vy: 30 + rand(w) * 60, color: '#C68A4E', fall: 260 }))
    }
    if (trip.then === 'dance') { w.danceUntil = w.t + 2; love(w, 3) }
    if (trip.then === 'dizzy') w.dizzyUntil = w.t + 2.4
  }
  if (w.t < w.dizzyUntil) return play(w, 'dizzy')
  if (w.t < w.danceUntil) return play(w, 'dance')
  const scene = sceneOf(w)
  if (scene === 'run') {
    const lo = Math.min(SIDE, w.W / 2)
    const hi = w.W - lo
    const isRight = w.x >= hi - 4 ? false : w.x <= lo + 4 ? true : !w.flip
    go(w, isRight ? hi : lo)
    // Turning round takes no time, so a recorded lap keeps step with this one.
    if (w.trip !== null) (w.trip as Trip).from = ended
    w.flip = !isRight
    return
  }
  if (scene === 'surf') {
    const [lo, hi] = roomFor(ch, 'surf', w.W)
    const sway = swayOf(ch, w.W)
    if (w.move !== 'surf') {
      const to = clamp(w.x, lo + sway, hi - sway)
      if (Math.abs(to - w.x) > 2) return go(w, to, null, 0.8)
    }
    play(w, 'surf')
    w.x = surfAt(ch, w)
    return
  }
  const [lo, hi] = roomFor(ch, scene, w.W)
  if (w.x < lo - 1 || w.x > hi + 1) return go(w, clamp(w.x, lo, hi), null, 0.8)
  if (scene === 'idle' && w.t > w.restUntil && w.move === 'idle') {
    w.restUntil = w.t + 7 + rand(w) * 7
    const to = lo + rand(w) * (hi - lo)
    if (Math.abs(to - w.x) > 44) return go(w, to)
  }
  play(w, scene)
}

export const step = (w: Walker, ch: Art, dt: number) => {
  w.t += dt
  for (const b of w.bits) {
    b.age += dt
    b.vy -= b.fall * dt
    b.x += b.vx * dt
    b.y += b.vy * dt
    if (b.y < 0 && b.fall > 0) { b.y = 0; b.vy = 0; b.vx *= 0.8 }
  }
  w.bits = w.bits.filter(b => b.age < b.life)
  if (w.held !== null && w.cursor !== null) {
    const near = 1 - Math.exp(-26 * dt)
    const lo = Math.min(SIDE, w.W / 2)
    w.x += (clamp(w.cursor.x - w.held.dx, lo, w.W - lo) - w.x) * near
    w.y += (clamp(w.cursor.y - w.held.dy, 3, CEILING) - w.y) * near
    return
  }
  if (w.isFlying) return fly(w, dt)
  walk(w, ch)
}

// ---- what to draw ----
export type Shot = { move: string; frame: number; options: Options; x: number; lift: number }
const NO_BUBBLE: Options = { swapKey: 'dizzy', swap: { bubble: null } }
const NO_WIND: Options = { swapKey: 'thrown', swap: { 'speed lines': null, dust: null } }
const FEWER: Record<number, Options> = {
  1: { swapKey: 'one', swap: { 'helper 2': null, 'helper 3': null } },
  2: { swapKey: 'two', swap: { 'helper 3': null } },
}
const NONE: Options = {}
const mod = (a: number, n: number) => ((a % n) + n) % n
// Back and forth between two pictures, for a pose that lasts.
export const pong = (i: number, from: number, to: number) => {
  const n = to - from
  const k = mod(i, n * 2)
  return from + (k > n ? n * 2 - k : k)
}
// The accident plays once, and what is left of it stays.
export const AFTER: [number, number] = [26, 46]
export const optionsFor = (move: string, helpers: number): Options => (move === 'dizzy' ? NO_BUBBLE : move === 'crew' ? (FEWER[helpers] ?? NONE) : NONE)
export const frameOf = (move: string, secs: number) => {
  const i = Math.floor(secs * FPS + 1e-6)
  if (move === 'dizzy') return pong(i, AFTER[0], AFTER[1])
  if (move === 'oops' && i >= FRAMES) return pong(i - FRAMES + 20, AFTER[0], AFTER[1])
  return i % FRAMES
}
const flipped = new Map<Options, Options>()
const turned = (options: Options, isFlipped: boolean) => {
  if (!isFlipped) return options
  let o = flipped.get(options)
  if (o === undefined) flipped.set(options, (o = { ...options, flip: true }))
  return o
}
const HOP_S = 0.28

export const shotOf = (w: Walker, ch: Art, isStill = false): Shot => {
  const at = Math.round(w.x)
  if (isStill) {
    const [lo, hi] = roomFor(ch, w.scene, w.W)
    return { move: w.scene, frame: stillFrame(ch, w.scene), options: optionsFor(w.scene, w.helpers), x: Math.round(clamp(w.x, Math.min(lo, hi), Math.max(lo, hi))), lift: 0 }
  }
  if (w.held !== null || (w.isFlying && !w.isRolling)) {
    const frame = BUSY_HANDS[Math.floor(w.t * 20) % BUSY_HANDS.length] as number
    // The drawing has its own hop in it: take that out, and hold him by the pointer.
    return { move: 'dance', frame, options: NONE, x: at, lift: Math.round(w.y + holds(ch, 'dance', frame).leftFoot.y) }
  }
  if (w.isFlying) return { move: 'run', frame: Math.floor(mod(w.turn, 2) * 24) % FRAMES, options: turned(NO_WIND, w.flip), x: at, lift: Math.round(w.y) }
  if (w.trip !== null) return { move: 'run', frame: Math.floor(mod(rollAt(w.trip, w.t) + 1e-6, 2) * 24) % FRAMES, options: turned(NONE, w.trip.flip), x: at, lift: 0 }
  const move = w.move === 'dizzy' ? 'oops' : w.move
  const hop = (w.t - w.hopAt) / HOP_S
  const most = clamp(FLOOR - 1 - reachOf(ch, move).top, 0, 6)
  return { move, frame: frameOf(w.move, w.t - w.since), options: optionsFor(w.move, w.helpers), x: at, lift: hop > 0 && hop < 1 ? Math.round(Math.sin(hop * Math.PI) * most) : 0 }
}

export type Paint = (x: number, y: number, w: number, h: number, color: string) => void // y down from the top of the stage
export const paintBits = (w: Walker, paint: Paint) => {
  for (const b of w.bits) {
    const size = b.size * Math.min(1, (1 - b.age / b.life) * 2.2)
    if (b.color === 'heart') for (const [x, y, wide, high, color] of ART.heart) paint(b.x + x * size, FLOOR - b.y - (5 - y) * size, wide * size, high * size, color)
    else paint(b.x, FLOOR - b.y - size, size, size, b.color)
  }
}

// ---- the pointer ----
// The box around him, whatever he is doing. y is up from the floor.
export const isOn = (w: Walker, ch: Art, x: number, y: number) => {
  const { move, frame, lift, options } = shotOf(w, ch)
  const h = holds(ch, move, frame, options.flip)
  const mid = (h.leftFoot.x + h.rightFoot.x) / 2
  const left = Math.min(h.left.x, h.right.x, mid - 25)
  const right = Math.max(h.left.x, h.right.x, mid + 25)
  const top = move === 'run' ? 62 : -h.top.y + 10
  return x > w.x + left - 4 && x < w.x + right + 4 && y > lift - 4 && y < lift + top + 2
}

export const point = (w: Walker, ch: Art, type: string, x: number, down: number) => {
  const y = FLOOR - down
  if (type === 'leave') {
    if (w.held === null) { w.cursor = null; w.isOver = false }
    return
  }
  w.cursor = { x, y }
  w.trail = [...w.trail.filter(p => w.t - p.t < 0.09), { x, y, t: w.t }]
  const isOver = isOn(w, ch, x, y)
  if (type === 'down') {
    w.trail = [{ x, y, t: w.t }]
    w.awakeUntil = w.t + 25
    if (isOver) {
      // In some moves he stands to one side of the middle: take him from where he is.
      const h = holds(ch, shotOf(w, ch).move, shotOf(w, ch).frame, shotOf(w, ch).options.flip)
      w.x += (h.leftFoot.x + h.rightFoot.x) / 2
      w.held = { dx: x - w.x, dy: y - w.y, fromX: x, fromY: y, isMoved: false, since: w.t }
      w.trip = null
      w.treat = null
      w.isFlying = false
      return
    }
    if (w.isFlying) return
    // A click on open floor calls him over.
    const to = clamp(x, Math.min(SIDE, w.W / 2), w.W - Math.min(SIDE, w.W / 2))
    w.dizzyUntil = 0
    spray(w, 6, () => ({ x, y: 1, vx: (rand(w) - 0.5) * 110, vy: 30 + rand(w) * 40, life: 0.4, color: '#D97757', fall: 160 }))
    if (Math.abs(to - w.x) > 24) go(w, to, 'dance', 0.72)
    else { w.trip = null; w.danceUntil = w.t + 2 }
    return
  }
  if (type === 'move') {
    if (w.held !== null && Math.hypot(x - w.held.fromX, y - w.held.fromY) > 4) w.held.isMoved = true
    // He notices the pointer: one small hop.
    if (isOver && !w.isOver && w.held === null && w.t - w.hopAt > 1) w.hopAt = w.t
    w.isOver = isOver
    return
  }
  if (type !== 'up' || w.held === null) return
  const { isMoved } = w.held
  w.held = null
  w.awakeUntil = w.t + 25
  w.restUntil = w.t + 6
  if (isMoved) {
    const first = w.trail[0] ?? { x, y, t: w.t }
    const span = Math.max(0.016, w.t - first.t)
    w.vx = clamp((x - first.x) / span, -1000, 1000)
    w.vy = clamp((y - first.y) / span, -500, 420)
    w.isFlying = true
    w.isRolling = Math.abs(w.vx) > 90
    w.isWild = Math.abs(w.vx) > 620
    if (w.isRolling) w.flip = w.vx < 0
    w.turn = 0
    w.pokes = 0
    return
  }
  w.y = 0
  w.pokes = w.t - w.pokedAt < 2.6 ? w.pokes + 1 : 1
  w.pokedAt = w.t
  if (w.pokes >= 5) { w.pokes = 0; w.danceUntil = 0; w.dizzyUntil = w.t + 2.6; return }
  w.danceUntil = w.t + 2
  love(w, 2 + w.pokes)
}

// The same affection from a button, for apps that pass on no pointer.
export const pat = (w: Walker) => {
  w.awakeUntil = w.t + 25
  w.trip = null
  w.danceUntil = w.t + 2
  w.move = 'idle'
  love(w, 5)
}
export const feed = (w: Walker) => {
  const isRight = w.x < w.W / 2
  const x = clamp(w.x + (isRight ? 130 : -130), SIDE, w.W - SIDE)
  w.awakeUntil = w.t + 25
  w.treat = { x, since: w.t }
  go(w, x, 'dance')
}
