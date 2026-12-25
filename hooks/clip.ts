// A place as part of a clip: what never moves is drawn once, each moving thing gets
// one path to follow, and rain, snow and sand fall in endless loops.
import { clockOf } from './compose'
import { num, runOf, shape } from './svg'
import { H, stage } from './worlds/stage.mjs'
import type { Him, Look } from './worlds/stage.mjs'

type Part = [x: number, y: number, w: number, h: number, color: string]
type Frame = Part[]
const RATE = 6 // looks a second
const PAGE = 200
const FALLING = /^(b|tail|m:drift)$/
const NOBODY: Him = { x: -900, lift: 0, raise: 0, lean: 0, drop: 0, sx: 1, sy: 1, fit: 0, isIdle: false, isAir: false, isSurf: false }

const ROOM = 90 // a thing half off the edge is still one thing
const isOn = (p: readonly number[], W: number) => (p[2] as number) >= 0.4 && (p[3] as number) >= 0.4 && (p[0] as number) < W + ROOM && (p[0] as number) + (p[2] as number) > -ROOM && (p[1] as number) < H && (p[1] as number) + (p[3] as number) > 0

// One moving thing: its poses lie one under the other, and it slides as a whole.
const book = (frames: readonly Frame[], step: number, secs: number): string => {
  const poses = new Map<string, number>()
  let sheets = ''
  const page: number[] = []
  const xs: number[] = []
  const ys: number[] = []
  frames.forEach((f, i) => {
    if (i % step !== 0) return
    if (f.length === 0) { page.push(-1); xs.push(xs.at(-1) ?? NaN); ys.push(ys.at(-1) ?? NaN); return }
    const x = Math.min(...f.map(b => b[0]))
    const y = Math.min(...f.map(b => b[1]))
    const drawn = shape(f.map(b => [Math.round(b[0] - x), Math.round(b[1] - y), Math.max(1, Math.round(b[2])), Math.max(1, Math.round(b[3])), b[4]]))
    let k = poses.get(drawn)
    if (k === undefined) { k = poses.size; poses.set(drawn, k); sheets += `<g transform="translate(0 ${-PAGE * (k + 1)})">${drawn}</g>` }
    page.push(k)
    xs.push(x)
    ys.push(y)
  })
  if (poses.size === 0) return ''
  const first = xs.findIndex(v => !Number.isNaN(v))
  for (let i = 0; i < first; i += 1) { xs[i] = xs[first] as number; ys[i] = ys[first] as number }
  const at = (i: number) => `0 ${(((page[i] as number) + 1) * PAGE) || 0}`
  const turns = page.map((_, i) => i).filter(i => i === 0 || page[i] !== page[i - 1])
  const flips = turns.length === 1 ? '' : `<animateTransform attributeName="transform" type="translate" calcMode="discrete" dur="${num(secs)}s" fill="freeze" values="${turns.map(at).join(';')}" keyTimes="${turns.map(i => (i === 0 ? '0' : num(i / page.length, 1000))).join(';')}"/>`
  // A leap across the picture is no slide: hold, then be there.
  const jumps = xs.map((_, i) => i).filter(i => i > 0 && (Math.abs((xs[i] as number) - (xs[i - 1] as number)) > 40 || Math.abs((ys[i] as number) - (ys[i - 1] as number)) > 30))
  const slide = runOf([xs, ys], secs, jumps, 0.6)
  return `<g transform="translate(${num(xs[0] as number)} ${num(ys[0] as number)})">${slide}<g transform="translate(${at(0)})">${flips}${sheets}</g></g>`
}

// Many small pieces that each go their own way.
const loose = (frames: readonly Frame[], step: number, secs: number): string | null => {
  const seen = frames.filter((_, i) => i % step === 0)
  const lead = seen[0] as Frame
  if (seen.some(f => f.length !== lead.length)) return null
  return lead.map((b, k) => {
    let inner = ''
    const all = [0, 1, 2, 3].map(j => seen.map(f => (f[k] as Part)[j] as number))
    ;['x', 'y', 'width', 'height'].forEach((name, j) => { inner += runOf([all[j] as number[]], secs, [], 0.7, name) })
    const alpha = seen.map(f => ((f[k] as Part)[4].length > 7 ? Number.parseInt((f[k] as Part)[4].slice(7), 16) / 255 : 1))
    const isGlowing = Math.max(...alpha) - Math.min(...alpha) > 0.12
    if (isGlowing) inner += runOf([alpha], secs, [], 0.08, 'fill-opacity')
    const seenAs = alpha[0] as number
    return `<rect x="${num(b[0])}" y="${num(b[1])}" width="${num(b[2])}" height="${num(b[3])}" fill="${b[4].slice(0, 7)}"${seenAs < 1 || isGlowing ? ` fill-opacity="${num(seenAs, 100)}"` : ''}${inner === '' ? '/>' : `>${inner}</rect>`}`
  }).join('')
}

// Light that changes all over, such as the northern lights: one picture melts into the next.
const melting = (frames: readonly Frame[], secs: number): string => {
  const n = Math.max(2, Math.round(secs / 2.2))
  const rough = (c: string) => (c.length > 7 ? c.slice(0, 7) + Math.max(17, Math.round(Number.parseInt(c.slice(7), 16) / 17) * 17).toString(16).padStart(2, '0') : c)
  let out = ''
  for (let k = 0; k <= n; k += 1) {
    const f = frames[Math.round((k / n) * (frames.length - 1))] as Frame
    if (f.length === 0) continue
    const list = f.map((b): Part => [Math.round(b[0]), Math.round(b[1]), Math.round(b[0] + b[2]) - Math.round(b[0]), Math.max(1, Math.round(b[3])), rough(b[4])]).sort((a, b) => (a[4] < b[4] ? -1 : a[4] > b[4] ? 1 : 0))
    const keys = [0, k - 1, k, k + 1, n].filter((v, i, all) => v >= 0 && v <= n && all.indexOf(v) === i).sort((a, b) => a - b)
    out += `<g opacity="${k === 0 ? 1 : 0}"><animate attributeName="opacity" dur="${num(secs)}s" fill="freeze" values="${keys.map(v => (v === k ? 1 : 0)).join(';')}" keyTimes="${keys.map(v => (v === n ? '1' : num(v / n, 1000))).join(';')}"/>${shape(list)}</g>`
  }
  return out
}

// Whatever falls or flies past at an even speed goes round for ever.
const falling = (look: Look, W: number, t: number, most: number): string => {
  const list = (at: number) => {
    const out: Part[] = []
    const s = stage((x, y, w, h, color, tag) => { if (FALLING.test(tag)) out.push([x, y, w, h, color]) }, W, look, at)
    s.land(true)
    s.weather(NOBODY)
    return out
  }
  const now = list(t)
  const next = list(t + 0.02)
  if (now.length !== next.length) return ''
  const every = Math.max(1, Math.ceil(now.length / most))
  let out = ''
  now.forEach((b, i) => {
    const n = next[i] as Part
    // Neighbours are the parts of one flake or streak, so they go or stay together.
    if (Math.floor(i / 3) % every !== 0 || Math.abs(n[2] - b[2]) > 1) return
    const vx = (n[0] - b[0]) / 0.02
    const vy = (n[1] - b[1]) / 0.02
    if (Math.abs(vx) > 4000 || Math.abs(vy) > 1500 || Math.hypot(vx, vy) < 4) return
    const isFalling = Math.abs(vy) > Math.abs(vx) * 0.4
    const span = isFalling ? (H + b[3]) / Math.abs(vy) : (W + b[2]) / Math.abs(vx)
    const gone = isFalling ? (b[1] + b[3]) / vy : vx > 0 ? (b[0] + b[2]) / vx : (W - b[0]) / -vx
    const from: [number, number] = [b[0] - vx * gone, isFalling ? -b[3] : b[1]]
    const to: [number, number] = [from[0] + vx * span, isFalling ? H : b[1]]
    out += `<g><animateTransform attributeName="transform" type="translate" dur="${num(span, 100)}s" begin="${num(-(((gone % span) + span) % span), 100)}s" repeatCount="indefinite" values="${num(from[0])} ${num(from[1])};${num(to[0])} ${num(to[1])}"/>${shape([[0, 0, b[2], b[3], b[4]]])}</g>`
  })
  return out
}

export type Backdrop = { behind: string; front: string }

// `rough` leaves out more, for the heaviest scenes.
export const backdrop = (look: Look, W: number, from: number, secs: number, isBusy: boolean, rough: number): Backdrop => {
  const n = Math.round(secs * RATE)
  const shots: { tag: string; b: Part; key: string }[][] = []
  const fronts: typeof shots = []
  for (let i = 0; i <= n; i += 1) {
    const back: (typeof shots)[number] = []
    const front: (typeof shots)[number] = []
    let into = back
    const s = stage((x, y, w, h, color, tag) => {
      if (!isOn([x, y, w, h], W) || FALLING.test(tag)) return
      const b: Part = [x, y, w, h, color]
      into.push({ tag, b, key: `${tag}|${Math.round(x * 10)},${Math.round(y * 10)},${Math.round(w * 10)},${Math.round(h * 10)}${color}` })
    }, W, look, clockOf(from * 1000 + (i / RATE) * 1000))
    s.sky()
    s.land(isBusy, true)
    into = front
    s.near()
    s.weather(NOBODY)
    shots.push(back)
    fronts.push(front)
  }
  const develop = (all: typeof shots) => {
    // What is there, unchanged, in every shot.
    const count = new Map<string, number>()
    for (const shot of all) for (const key of new Set(shot.map(p => p.key))) count.set(key, (count.get(key) ?? 0) + 1)
    const isFixed = (key: string) => count.get(key) === all.length
    const groups = new Map<string, Frame[]>()
    const order: { at: number; id: string }[] = []
    all.forEach((shot, i) => {
      let fixed = 0
      let turn = 0
      let last = ''
      const got = new Set<string>()
      for (const p of shot) {
        if (isFixed(p.key) && !got.has(p.key)) { got.add(p.key); fixed += 1; last = ''; turn = 0; continue }
        if (p.tag !== last) { last = p.tag; turn += 1 }
        const id = `${fixed}/${p.tag}/${p.tag === 's' ? turn : ''}`
        let frames = groups.get(id)
        if (frames === undefined) {
          frames = Array.from({ length: all.length }, () => [])
          groups.set(id, frames)
          order.push({ at: fixed, id })
        }
        ;(frames[i] as Frame).push(p.b)
      }
    })
    const got = new Set<string>()
    const fixed = (all[0] ?? []).filter(p => isFixed(p.key) && !got.has(p.key) && got.add(p.key)).map(p => p.b)
    order.sort((a, b) => a.at - b.at)
    let out = ''
    let from = 0
    for (const { at, id } of order) {
      if (at > from) { out += shape(fixed.slice(from, at)); from = at }
      const frames = groups.get(id) as Frame[]
      const paged = book(frames, id.includes('/m:') ? 1 : rough, secs)
      const own = paged.length > 1200 ? loose(frames, rough, secs) : null
      let best = own !== null && own.length < paged.length ? own : paged
      if (best.length > 6000 && /m:(curtain|rays|gleam|peek|patch|arc)/.test(id)) {
        const soft = melting(frames, secs)
        if (soft.length < best.length) best = soft
      } else for (let step = rough * 2; best.length > 6000 && step <= 16; step *= 2) best = [book(frames, step, secs), loose(frames, step, secs) ?? best, best].reduce((a, b) => (b.length < a.length ? b : a))
      // For whoever asked for less motion: the first moment of it, standing still.
      const calm = shape(frames.find(f => f.length > 0) ?? [])
      out += best.includes('<animate') ? `<g class="m">${best}</g>${calm.length < 1500 ? `<g class="s">${calm}</g>` : ''}` : best
    }
    return out + shape(fixed.slice(from))
  }
  return { behind: `${develop(shots)}<g class="m">${falling(look, W, clockOf(from * 1000), Math.round(70 / rough))}</g>`, front: develop(fronts) }
}
