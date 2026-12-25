import type { Look as Place, Mood } from './worlds/stage.mjs'

// The little world: one character with physics, scenery that grows in and out,
// and the pointer. Everything is in CSS-like pixels; the drawing converts.
export type Look = 'open' | 'happy' | 'shut' | 'dizzy'
export type Bit = { id: number; x: number; y: number; vx: number; vy: number; age: number; life: number; size: number; color: string; fall: number; art?: 'heart' | 'zed' | 'star' | 'question' }
export type World = {
  t: number; W: number; H: number; scene: string; since: number; isWinter: boolean
  x: number; y: number; vx: number; vy: number; dir: number
  squash: number; squashV: number; lean: number; armL: number; armR: number; crouch: number; gaze: number; stride: number
  look: Look; mix: Record<string, number>; bits: Bit[]; flakes: { x: number; y: number; v: number; s: number }[]
  head: number; painted: number; paintDir: number; pops: number[]
  held: { dx: number; dy: number; fromX: number; fromY: number; isMoved: boolean } | null
  cursor: { x: number; y: number; at: number } | null
  trail: { x: number; y: number; t: number }[]
  isFlying: boolean; dizzyUntil: number; callX: number | null; callUntil: number; pokes: number; pokedAt: number; awakeUntil: number
  hatY: number; hatV: number; hatX: number; whim: { kind: 'stroll' | 'wave' | 'hop' | 'look' | 'sit'; until: number; x: number }
  nextBurst: number
  isCoarse: boolean // fewer specks, for apps that take pictures
  bitCount: number
  treat: { x: number; y: number; v: number } | null
  helpers: number // how many are really at work beside him
  // In a place: where he waits and what he does there, how far he has settled into it,
  // and how high the ground, the water or the boat carries him.
  spot: Mood | null; settled: number; fit: number; busyUntil: number; raise: number; raiseTo: number; floor: number
  place: Place | null; clock: number // where he is, and the time there in seconds
}

export const U = 4 // one art pixel of the character
export const BODY_W = 12 * U
export const BODY_H = 8 * U
const EDGE = 8
const GRAVITY = 1100
const CONFETTI = ['#D97757', '#5B8DEF', '#46A758', '#F2C14E', '#C98BDB', '#F27EA9']
export const SCENERY = ['idle', 'think', 'read', 'write', 'run', 'search', 'surf', 'crew', 'juggle', 'ask', 'done', 'oops', 'sleep']

let seed = 7
export const seedNow = () => seed
export const reseed = (to: number) => { seed = to }
export const rand = () => {
  seed = (seed * 16807) % 2147483647
  return seed / 2147483647
}
const pick = <T,>(list: readonly T[]): T => list[Math.floor(rand() * list.length)] as T
export const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v))
const ease = (from: number, to: number, rate: number, dt: number) => from + (to - from) * (1 - Math.exp(-rate * dt))

export const HOME = 14 // where the snowman stands
export const create = (W: number, H: number): World => ({
  t: 0, W, H, scene: 'idle', since: 0, isWinter: false,
  x: 64, y: 0, vx: 0, vy: 0, dir: 1,
  squash: 0, squashV: 0, lean: 0, armL: 0, armR: 0, crouch: 0, gaze: 0, stride: 0,
  look: 'open', mix: { idle: 1 }, bits: [], flakes: Array.from({ length: 26 }, () => ({ x: rand(), y: rand(), v: 9 + rand() * 13, s: rand() > 0.6 ? 3 : 2 })),
  head: 0, painted: 0, paintDir: 1, pops: [],
  held: null, cursor: null, trail: [],
  isFlying: false, dizzyUntil: 0, callX: null, callUntil: 0, pokes: 0, pokedAt: -9, awakeUntil: 0,
  hatY: 0, hatV: 0, hatX: 0, whim: { kind: 'wave', until: 2.4, x: 64 },
  nextBurst: 0,
  isCoarse: false,
  bitCount: 0,
  treat: null,
  helpers: 0,
  spot: null, settled: 0, fit: 0, busyUntil: 0, raise: 0, raiseTo: 0, floor: 0, place: null, clock: 0,
})

export const water = (w: World, x: number) => 13 + 5.5 * Math.sin(x / 58 - w.t * 1.9) + 2.5 * Math.sin(x / 21 + w.t * 2.7)
export const propCount = (w: World, gap: number) => Math.max(1, Math.floor((w.W - 60) / gap))
export const propX = (w: World, i: number, gap: number) => {
  const n = propCount(w, gap)
  return n === 1 ? w.W / 2 : 70 + (i * (w.W - 140)) / (n - 1)
}
export const GAP: Record<string, number> = { read: 190, run: 210, search: 74, juggle: 120, ask: 130 }

const spray = (w: World, n: number, make: () => Partial<Bit>) => {
  const most = w.isCoarse ? Math.ceil(n * (w.place === null ? 0.6 : 0.35)) : n
  for (let i = 0; i < most && w.bits.length < 150; i += 1)
    w.bits.push({ id: (w.bitCount += 1), x: 0, y: 0, vx: 0, vy: 0, age: 0, life: 0.8, size: 4, color: '#8B8F98', fall: 0, ...make() })
}
const dust = (w: World, n: number) =>
  spray(w, n, () => ({ x: w.x + BODY_W / 2 + (rand() - 0.5) * 30, y: 2, vx: (rand() - 0.5) * 90 - w.vx * 0.15, vy: 20 + rand() * 40, life: 0.35 + rand() * 0.25, size: 3 + rand() * 3, fall: 80 }))
const love = (w: World, n: number) =>
  spray(w, n, () => ({ x: w.x + 8 + rand() * 32, y: w.y + w.raise + BODY_H, vx: (rand() - 0.5) * 50, vy: 34 + rand() * 26, life: 1.1, size: 2, art: 'heart' }))
const burst = (w: World, x: number, y: number, n = 16) =>
  spray(w, n, () => {
    const a = rand() * Math.PI * 2
    const s = 50 + rand() * 110
    return { x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s + 40, life: 0.9 + rand() * 0.6, size: 3 + rand() * 2.5, color: pick(CONFETTI), fall: 210 }
  })

const jump = (w: World, v: number) => {
  w.busyUntil = w.t + 1.8
  if ((w.y > 0.5 && w.settled === 0) || w.isFlying) return
  w.settled = 0
  w.vy = v
  w.y = Math.max(w.y, 0.6)
  w.squashV += 5
}

const steer = (w: World, tx: number, speed: number, dt: number) => {
  const want = clamp((tx - w.x) * 3.4, -speed, speed)
  w.vx = ease(w.vx, want, 7, dt)
  if (Math.abs(want) > 6) w.dir = Math.sign(want)
}
const patrol = (w: World, speed: number, dt: number) => {
  const far = w.W - BODY_W - EDGE
  if (w.x >= far - 4) w.dir = -1
  if (w.x <= EDGE + 4) w.dir = 1
  // Slow into the turn, so a change of direction reads as weight.
  const room = w.dir > 0 ? far - w.x : w.x - EDGE
  w.vx = ease(w.vx, w.dir * Math.max(speed * 0.3, Math.min(speed, room * 4)), 6, dt)
}

const idle = (w: World, dt: number) => {
  if (w.t > w.whim.until) {
    const kind = pick(['stroll', 'stroll', 'wave', 'hop', 'look', 'sit'] as const)
    const x = kind === 'stroll' ? EDGE + rand() * (w.W - BODY_W - EDGE * 2) : w.x
    w.whim = { kind, x, until: w.t + (kind === 'stroll' ? 1.2 + Math.abs(x - w.x) / 62 : 1.8 + rand() * 1.8) }
  }
  steer(w, w.whim.x, 78, dt)
  if (w.whim.kind === 'hop' && w.y === 0 && w.t % 0.9 < dt) jump(w, 190)
}

// Slides him into the very pose the place was drawn with. A high spot, such as a
// camel's back, is reached with a hop.
const settle = (w: World, spot: Mood, isWatching: boolean) => {
  const m = w.settled * w.settled * (3 - 2 * w.settled)
  const to = (from: number, end: number) => (m === 1 ? end : from + (end - from) * m)
  w.x = to(w.x, spot.x)
  w.y = to(w.y, spot.y) + (spot.y > 10 && m < 1 ? Math.sin(w.settled * Math.PI) * 3 : 0)
  w.vy = 0
  w.vx = to(w.vx, spot.vx)
  w.stride = m === 1 ? spot.stride : w.stride
  w.lean = to(w.lean, spot.lean)
  w.armL = to(w.armL, spot.armL)
  w.armR = to(w.armR, spot.armR)
  w.crouch = to(w.crouch, spot.crouch)
  w.squash = to(w.squash, 0)
  if (!isWatching) w.gaze = to(w.gaze, spot.gaze)
  if (m > 0.5) w.look = spot.look as Look
}

export const step = (w: World, dt: number) => {
  w.t += dt
  const scene = w.scene === 'sleep' && w.t < w.awakeUntil ? 'idle' : w.scene
  for (const name of SCENERY) w.mix[name] = ease(w.mix[name] ?? 0, name === scene ? 1 : 0, name === scene ? 5 : 8, dt)

  const isDizzy = w.t < w.dizzyUntil || scene === 'oops'
  const isCalled = w.callX !== null && w.t < w.callUntil
  const grounded = w.y <= 0 && !w.isFlying && w.held === null
  // Free, and the place has something for him to do: over to his spot.
  const { spot } = w
  const isFree = spot !== null && scene === 'idle' && !isDizzy && !isCalled && w.held === null && !w.isFlying && w.treat === null && w.t > w.busyUntil
  if (!isFree) w.settled = 0
  else if (w.settled > 0 || (w.y <= 0 && Math.abs(spot.x - w.x) < 7)) w.settled = Math.min(1, w.settled + dt / 0.45)
  w.raise = Math.abs(w.raiseTo - w.raise) < 0.01 || w.settled === 1 ? w.raiseTo : ease(w.raise, w.raiseTo, 9, dt)
  let armL = 0
  let armR = 0
  let crouch = 0
  let lean = 0
  let look: Look = 'open'

  if (w.held !== null && w.cursor !== null) {
    const tx = w.cursor.x - w.held.dx
    const ty = clamp(w.H - w.cursor.y - w.held.dy - w.raise, 0, w.H - BODY_H - 2 - w.raise)
    const px = w.x
    w.x = ease(w.x, clamp(tx, 0, w.W - BODY_W), 24, dt)
    w.y = ease(w.y, ty, 24, dt)
    w.vx = (w.x - px) / Math.max(dt, 0.004)
    lean = clamp(-w.vx / 240, -1.4, 1.4)
    armL = -1.6 + Math.sin(w.t * 17) * 0.8
    armR = -1.6 - Math.sin(w.t * 17) * 0.8
  } else if (w.isFlying) {
    w.vy -= GRAVITY * dt
    w.x += w.vx * dt
    w.y += w.vy * dt
    if (w.x < 0 || w.x > w.W - BODY_W) {
      w.x = clamp(w.x, 0, w.W - BODY_W)
      w.vx *= -0.62
      w.squashV += 5
      burst(w, w.vx > 0 ? 2 : w.W - 2, w.y + 16, 5)
    }
    if (w.y > w.H - BODY_H) {
      w.y = w.H - BODY_H
      w.vy = Math.min(0, w.vy) * 0.5
    }
    if (w.y <= 0) {
      const hit = -w.vy
      w.y = 0
      w.squashV -= clamp(hit / 45, 2, 12)
      dust(w, 7)
      if (hit > 150) {
        w.vy = hit * 0.46
        w.vx *= 0.72
      } else {
        w.isFlying = false
        w.vy = 0
        if (Math.abs(w.vx) > 170 || w.pokes >= 5) w.dizzyUntil = w.t + 2.2
      }
    }
    armL = -2
    armR = -2
    look = 'happy'
  } else {
    if (w.settled === 0 && (w.y > 0 || w.vy > 0)) {
      w.vy -= GRAVITY * dt
      w.y += w.vy * dt
      if (w.y <= 0) {
        w.y = 0
        w.vy = 0
        w.squashV -= 6
        dust(w, 4)
      }
    }
    if (isDizzy) {
      w.vx = ease(w.vx, 0, 5, dt)
      lean = Math.sin(w.t * 5) * 0.75
      look = 'dizzy'
      crouch = 0.5
    } else if (isCalled && w.callX !== null) {
      steer(w, clamp(w.callX - BODY_W / 2, EDGE, w.W - BODY_W - EDGE), 330, dt)
      if (Math.abs(w.callX - BODY_W / 2 - w.x) < 10) {
        armR = -1.6 + Math.sin(w.t * 16) * 0.7
        look = 'happy'
      }
    } else {
      switch (scene) {
        case 'think':
          patrol(w, 58, dt)
          armR = -0.9
          break
        case 'read':
          patrol(w, 34, dt)
          armL = 0.5
          armR = 0.5
          break
        case 'write':
          patrol(w, 150, dt)
          armL = Math.sin(w.t * 26) * 0.8
          armR = -Math.sin(w.t * 26) * 0.8
          break
        case 'run': {
          patrol(w, 285, dt)
          lean = w.dir * 0.7
          armL = Math.sin(w.t * 20) * 0.9
          armR = -Math.sin(w.t * 20) * 0.9
          const gap = GAP.run ?? 210
          for (let i = 0; i < propCount(w, gap); i += 1) {
            const ahead = (propX(w, i, gap) - (w.x + BODY_W / 2)) * w.dir
            if (ahead > 20 && ahead < 62 && Math.abs(w.vx) > 150) jump(w, 285)
          }
          if (grounded && rand() < dt * (w.isCoarse && w.place !== null ? 5 : 14)) dust(w, 1)
          break
        }
        case 'search':
          patrol(w, 105, dt)
          armL = w.dir < 0 ? -0.8 : 0
          armR = w.dir > 0 ? -0.8 : 0
          break
        case 'surf': {
          patrol(w, 135, dt)
          const cx = w.x + BODY_W / 2
          lean = clamp((water(w, cx + 14) - water(w, cx - 14)) / 9, -1.2, 1.2)
          armL = -1.1 + lean * 0.6
          armR = -1.1 - lean * 0.6
          if (rand() < dt * (w.isCoarse ? (w.place === null ? 12 : 5) : 26))
            spray(w, 1, () => ({ x: cx - w.dir * 26, y: water(w, cx) + 2, vx: -w.dir * (30 + rand() * 50), vy: 40 + rand() * 60, life: 0.5, size: 3, color: '#D6ECFA', fall: 260 }))
          break
        }
        case 'crew':
          patrol(w, 66, dt)
          armR = -1.6 + Math.sin(w.t * 9) * 0.5
          armL = -1.6 - Math.sin(w.t * 9) * 0.5
          break
        case 'juggle':
          patrol(w, 72, dt)
          armL = Math.sin(w.t * 10.5) * 0.9 - 0.3
          armR = -Math.sin(w.t * 10.5) * 0.9 - 0.3
          break
        case 'ask':
          steer(w, w.W / 2 - BODY_W / 2, 330, dt)
          armR = -1.5 + Math.sin(w.t * 11) * 0.8
          if (Math.abs(w.vx) < 12 && w.t % 1.3 < dt) jump(w, 170)
          break
        case 'done':
          patrol(w, 190, dt)
          armL = -2
          armR = -2
          look = 'happy'
          if (w.y === 0) jump(w, 270)
          if (w.t > w.nextBurst && w.t - w.since < 4.2) {
            w.nextBurst = w.t + 0.2
            burst(w, 30 + rand() * (w.W - 60), w.H * (0.45 + rand() * 0.45), 11)
          }
          break
        case 'sleep':
          steer(w, 64, 80, dt)
          if (Math.abs(w.vx) < 5) {
            crouch = 1.7
            look = 'shut'
            if (w.t % 1.5 < dt)
              spray(w, 1, () => ({ x: w.x + 40, y: w.y + w.raise + 26, vx: 9 + rand() * 5, vy: 15, life: 2.6, size: 2, art: 'zed' }))
          }
          break
        default:
          if (spot !== null) {
            // The spot itself may be on the move, so he keeps up with it.
            if (isFree && w.settled === 0) steer(w, spot.x + Math.sign(spot.x - w.x) * 3, 130, dt)
            else if (w.settled === 0) w.vx = ease(w.vx, 0, 7, dt)
            if (!isFree && w.whim.kind === 'wave' && w.t < w.whim.until) armR = -1.6 + Math.sin(w.t * 12) * 0.7
            break
          }
          idle(w, dt)
          if (w.whim.kind === 'wave') armR = -1.6 + Math.sin(w.t * 12) * 0.7
          if (w.whim.kind === 'sit') crouch = 1.4
      }
    }
    w.x = clamp(w.x + w.vx * dt, 0, w.W - BODY_W)
  }

  if (isDizzy && w.t % 0.45 < dt)
    spray(w, 1, () => ({ x: w.x + 6 + rand() * 32, y: w.y + w.raise + BODY_H + 2, vx: (rand() - 0.5) * 30, vy: 22, life: 0.8, size: 1.6, art: 'star' }))

  // Eyes: the pointer first, then where the feet are going.
  const mid = w.x + BODY_W / 2
  const isWatching = w.cursor !== null && w.t - w.cursor.at < 5
  const gaze = isWatching && w.cursor !== null ? clamp((w.cursor.x - mid) / 70, -1, 1)
    : Math.abs(w.vx) > 12 ? w.dir * 0.8
    : w.whim.kind === 'look' && scene === 'idle' ? Math.sign(Math.sin(w.t * 2.4)) * 0.9 : 0
  w.gaze = ease(w.gaze, gaze, 11, dt)
  w.lean = ease(w.lean, lean, 12, dt)
  w.armL = ease(w.armL, armL, 20, dt)
  w.armR = ease(w.armR, armR, 20, dt)
  w.crouch = ease(w.crouch, crouch, 9, dt)
  w.look = look
  // Squash and stretch on a real spring, always settling back to rest.
  w.squashV += (-230 * w.squash - 15 * w.squashV) * dt
  w.squash = clamp(w.squash + w.squashV * dt, -0.34, 0.3)
  w.stride += Math.abs(w.vx) * dt * 0.115
  if (spot !== null && w.settled > 0) settle(w, spot, isWatching)
  w.fit = w.settled > 0 ? Math.max(w.fit, w.settled) : Math.max(0, w.fit - dt / 0.25)

  // Code that paints itself along the whole floor behind the typing.
  if (scene === 'write') {
    if (w.paintDir !== w.dir) {
      w.paintDir = w.dir
      w.painted += 1
    }
    w.head = mid
  }

  for (let i = 0; i < 40; i += 1) {
    const gap = scene === 'juggle' ? 120 : 74
    const isNear = (scene === 'search' || scene === 'juggle') && i < propCount(w, gap) && Math.abs(propX(w, i, gap) - (mid + w.dir * 20)) < 30
    w.pops[i] = ease(w.pops[i] ?? 0, isNear ? 1 : 0, isNear ? 16 : 1.6, dt)
  }

  if (w.isWinter && (scene === 'idle' || scene === 'sleep'))
    for (const f of w.flakes) {
      f.y += (f.v * dt) / w.H
      f.x += (Math.sin(w.t * 0.8 + f.v) * 5 * dt) / w.W
      if (f.y > 1) { f.y = -0.05; f.x = rand() }
    }

  if (w.hatY > 0 || w.hatV > 0) {
    w.hatV -= 520 * dt
    w.hatY = Math.max(0, w.hatY + w.hatV * dt)
    if (w.hatY === 0) w.hatV = w.hatV < -70 ? -w.hatV * 0.35 : 0
  }

  if (w.treat !== null) {
    const { treat } = w
    treat.v -= 620 * dt
    treat.y = Math.max(0, treat.y + treat.v * dt)
    if (treat.y === 0) treat.v = 0
    if (treat.y < BODY_H && Math.abs(treat.x - mid) < 26) {
      w.treat = null
      spray(w, 9, () => ({ x: treat.x, y: 16, vx: (rand() - 0.5) * 120, vy: 30 + rand() * 60, life: 0.6, size: 3, color: '#C68A4E', fall: 260 }))
      love(w, 3)
      jump(w, 190)
    }
  }

  for (const b of w.bits) {
    b.age += dt
    b.vy -= b.fall * dt
    b.x += b.vx * dt
    b.y += b.vy * dt
    if (b.y < 0 && b.fall > 0) { b.y = 0; b.vy = 0; b.vx *= 0.8 }
  }
  w.bits = w.bits.filter(b => b.age < b.life)
}

const isOnClaude = (w: World, x: number, y: number) =>
  x > w.x - 6 && x < w.x + BODY_W + 6 && w.H - y > w.y + w.raise - 6 && w.H - y < w.y + w.raise + BODY_H + 10

export const pointer = (w: World, type: string, x: number, y: number) => {
  if (type === 'leave') {
    if (w.held === null) w.cursor = null
    return
  }
  w.cursor = { x, y, at: w.t }
  w.trail = [...w.trail.filter(p => w.t - p.t < 0.09), { x, y, t: w.t }]

  if (type === 'down') {
    w.trail = [{ x, y, t: w.t }]
    if (isOnClaude(w, x, y)) {
      w.held = { dx: x - w.x, dy: w.H - y - w.y - w.raise, fromX: x, fromY: y, isMoved: false }
      w.isFlying = false
      w.vy = 0
      w.squashV -= 4
      return
    }
    if (w.isWinter && w.mix.idle !== undefined && w.mix.idle > 0.5 && x < HOME + 36 && w.H - y < 56) {
      w.hatV = 190
      spray(w, 10, () => ({ x: HOME + 17, y: 38, vx: (rand() - 0.5) * 120, vy: 30 + rand() * 70, life: 0.7, size: 3, color: '#EAF3FC', fall: 260 }))
      return
    }
    // A click on open floor calls him over.
    w.callX = x
    w.callUntil = w.t + Math.abs(x - w.x) / 260 + 1.6
    w.awakeUntil = w.t + 25
    w.whim = { kind: 'wave', x: clamp(x - BODY_W / 2, EDGE, w.W - BODY_W - EDGE), until: w.callUntil }
    spray(w, 6, () => ({ x, y: 2, vx: (rand() - 0.5) * 110, vy: 30 + rand() * 40, life: 0.4, size: 3, color: '#D97757', fall: 160 }))
    return
  }

  if (type === 'move' && w.held !== null && Math.hypot(x - w.held.fromX, y - w.held.fromY) > 4) w.held.isMoved = true

  if (type === 'up' && w.held !== null) {
    const wasMoved = w.held.isMoved
    w.held = null
    w.awakeUntil = w.t + 25
    if (wasMoved) {
      const first = w.trail[0]
      const span = first === undefined ? 0 : Math.max(0.016, w.t - first.t)
      w.vx = first === undefined ? 0 : clamp((x - first.x) / span, -1100, 1100)
      w.vy = first === undefined ? 0 : clamp((first.y - y) / span, -600, 520)
      w.isFlying = true
      w.whim = { kind: 'look', x: w.x, until: w.t + 2 }
      return
    }
    w.pokes = w.t - w.pokedAt < 1.4 ? w.pokes + 1 : 1
    w.pokedAt = w.t
    if (w.pokes >= 5) {
      w.pokes = 0
      w.dizzyUntil = w.t + 2.6
      burst(w, w.x + BODY_W / 2, w.y + 20, 14)
      return
    }
    w.y = Math.max(w.y, 0)
    jump(w, 200 + w.pokes * 25)
    love(w, 2 + w.pokes)
    w.whim = { kind: 'wave', x: w.x, until: w.t + 1.6 }
  }
}

// The same affection without a mouse, for apps that only pass on button presses.
export const pat = (w: World) => {
  w.awakeUntil = w.t + 25
  jump(w, 215)
  love(w, 5)
  w.whim = { kind: 'wave', x: w.x, until: w.t + 1.8 }
}
export const feed = (w: World) => {
  const isRight = w.x + BODY_W / 2 < w.W / 2
  const x = clamp(w.x + BODY_W / 2 + (isRight ? 110 : -110), 30, w.W - 30)
  w.treat = { x, y: w.H, v: 0 }
  w.awakeUntil = w.t + 25
  w.callX = x
  w.callUntil = w.t + 2.6
  w.whim = { kind: 'wave', x: clamp(x - BODY_W / 2, EDGE, w.W - BODY_W - EDGE), until: w.t + 2.6 }
}
