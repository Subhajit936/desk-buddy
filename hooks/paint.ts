import { ART } from './art'
import type { ArtName } from './art'
import { BODY_H, BODY_W, GAP, HOME, U, clamp, propCount, propX, water } from './world'
import type { World } from './world'

const CLAY = '#D97757'
const MOST_CREW = 15

const CODE = ['#C98BDB', '#6FA8E8', '#5FC39A', '#F2C14E', '#E88B6A', '#7D8794']
const TILES = ['#5B8DEF', '#46A758', '#F2C14E', '#C98BDB', '#E5484D', '#F27EA9']

const noise = (n: number) => {
  const v = Math.sin(n * 127.1) * 43758.5453
  return v - Math.floor(v)
}

// Draws one moment of the world as plain rectangles, y up from the floor. Every
// rectangle has a lasting name and a depth, so a recording can follow it.
// A rig is a spot that carries everything drawn for one character.
export type Rig = { id: string; x: number; y: number }
export type Pen = (tag: string, part: number, z: number, x: number, y: number, wide: number, high: number, color: string, rig: Rig | null) => void

export const paint = (w: World, pen: Pen, isCoarse = false) => {
  const { W, H, floor } = w
  let name = ''
  let depth = 0
  let count = 0
  let rig: Rig | null = null
  const at = (z: number, tag: string) => { depth = z; name = tag; count = 0 }
  // Whatever stands on the floor floats where the floor is water.
  const rect = (x: number, y: number, wide: number, high: number, color: string) => pen(name, count++, depth, x, depth < 20 ? y + floor : y, wide, high, color, rig)
  const art = (what: ArtName, x: number, y: number, size: number, grow = 1) => {
    const rects = ART[what]
    const tall = rects.reduce((m, r) => Math.max(m, r[1] + r[3]), 0)
    for (const [ax, ay, aw, ah, color] of rects) rect(x + ax * size, y + (tall - ay - ah) * size * grow, aw * size + 0.5, ah * size * grow + 0.5, color)
  }
  const mix = (name: string) => w.mix[name] ?? 0
  const has = (name: string) => mix(name) > 0.02

  const claude = (z: number, who: string, o: { x: number; y: number; u: number; stride: number; walk: number; lean: number; armL: number; armR: number; crouch: number; squash: number; gaze: number; look: string; blink: number; kick?: number }) => {
    const { u } = o
    const sx = 1 - o.squash * 0.7
    const sy = 1 + o.squash
    const cx = o.x + 6 * u
    const leg = Math.max(0.3, 2 - o.crouch)
    const bob = o.walk * Math.abs(Math.sin(o.stride * 2)) * 0.35
    // Shear by height is a lean that keeps the pixels square.
    const slab = (ax: number, ay: number, aw: number, ah: number, color: string) => {
      const tilt = o.lean * ((ay + ah / 2) / 8) * u * 1.6
      rect(cx + (ax - 6) * u * sx + tilt, o.y + ay * u * sy, aw * u * sx, ah * u * sy, color)
    }
    rig = { id: who, x: o.x, y: o.y }
    at(z, `${who}legs`)
    ;[2, 4, 7, 9].forEach((lx, i) => {
      const phase = Math.sin(o.stride * 2 + (i % 2) * Math.PI)
      const lift = Math.max(0, phase) * 0.9 * o.walk + (o.kick ?? 0) * (0.5 + 0.5 * Math.sin(w.t * 19 + i * 2))
      slab(lx + Math.cos(o.stride * 2 + (i % 2) * Math.PI) * 0.28 * o.walk, lift, 1, Math.max(0.3, leg + 0.3 - lift), CLAY)
    })
    const base = leg + bob
    at(z + 0.1, `${who}arms`)
    slab(0, base + 2 - o.armL, 2.3, 2, CLAY)
    slab(9.7, base + 2 - o.armR, 2.3, 2, CLAY)
    const isUpright = Math.abs(o.lean) < 0.05
    at(z + 0.2, `${who}${isUpright ? 'body' : 'slant'}`)
    if (isUpright) slab(2, base, 8, 6, CLAY)
    else for (let i = 0; i < 6; i += 1) slab(2, base + i, 8, i < 5 ? (isCoarse ? 1.7 : 1.15) : 1, CLAY)
    const gx = o.gaze * 0.7
    const ey = base + 4
    at(z + 0.3, `${who}eyes-${o.look === 'open' && o.blink > 0 ? 'shut' : o.look}`)
    for (const ex of [3, 8]) {
      const e = ex + gx
      if (o.look === 'happy') { slab(e - 0.5, ey - 0.1, 0.55, 0.65, '#000000'); slab(e, ey + 0.5, 1, 0.55, '#000000'); slab(e + 0.95, ey - 0.1, 0.55, 0.65, '#000000') }
      else if (o.look === 'dizzy') for (const [a, b] of [[0, 0], [1.1, 0], [0.55, 0.55], [0, 1.1], [1.1, 1.1]] as const) slab(e - 0.35 + a, ey - 0.4 + b, 0.6, 0.6, '#000000')
      else if (o.look === 'shut' || o.blink > 0) slab(e - 0.25, ey + 0.15, 1.5, 0.5, '#000000')
      else slab(e, ey, 1, 1, '#000000')
    }
    rig = null
    return base
  }

  // ---- scenery, behind him ----
  const winter = Math.max(mix('idle'), mix('sleep'))
  if (w.isWinter && winter > 0.02) {
    at(1, 'snow')
    for (const f of w.flakes) rect(f.x * W, H * (1 - f.y), f.s * winter, f.s * winter, '#C5D8EA')
    at(2, 'snowman')
    art('snowman', HOME, 0, 2.6, winter)
    at(3, 'hat')
    art('hat', HOME + 5, 37.5 * winter + w.hatY, 2.6, winter)
  }

  if (has('write')) {
    const grow = mix('write')
    for (let line = 0; line < 4; line += 1) {
      let x = 10 + noise(line + 3) * 24
      for (let i = 0; x < W - 14 && i < 60; i += 1) {
        const n = line * 97 + i * 13
        const wide = 16 + noise(n) * 58
        const isBehind = w.paintDir > 0 ? x < w.head : x + wide > w.head
        const lap = isBehind ? w.painted : w.painted - 1
        if (lap >= 0) {
          const from = isBehind && w.paintDir < 0 ? Math.max(x, w.head) : x
          const to = isBehind && w.paintDir > 0 ? Math.min(x + wide, w.head) : !isBehind && w.paintDir < 0 ? Math.min(x + wide, w.head) : x + wide
          at(4, `code-${line}-${i}-${lap}`)
          rect(from, (6 + line * 11) * grow, to - from, 5 * grow, CODE[Math.floor(noise(n + lap * 7.7) * CODE.length)] ?? '#7D8794')
        }
        x += wide + 8
      }
    }
  }
  if (has('read')) for (let i = 0; i < propCount(w, GAP.read ?? 190); i += 1) {
    at(5, `books-${i}`)
    art('books', propX(w, i, GAP.read ?? 190) - 16, 0, 2.5, mix('read'))
  }
  if (has('run')) {
    for (let i = 0; i < propCount(w, GAP.run ?? 210); i += 1) {
      at(6, `prompt-${i}`)
      art('prompt', propX(w, i, GAP.run ?? 210) - 14, 0, 2.5, mix('run'))
    }
    for (let i = 0; i < (isCoarse && w.place !== null ? 5 : 9); i += 1) {
      const speed = 420 + noise(i) * 260
      const span = W + 160
      const gone = (noise(i + 9) * span + w.t * speed) % span
      at(6.5, `wind-${i}`)
      rect(w.dir > 0 ? W - gone + 60 : gone - 100, 14 + noise(i + 4) * (H - 26), (26 + noise(i + 2) * 40) * mix('run'), 2, '#8B8F9866')
    }
  }
  if (has('search'))
    for (let i = 0; i < propCount(w, GAP.search ?? 74); i += 1) {
      const pop = w.pops[i] ?? 0
      const x = propX(w, i, GAP.search ?? 74) - 7
      at(7, `sheet-${i}`)
      art('sheet', x, pop * 15, 2.4, mix('search') * (0.55 + pop * 0.45))
      if (pop > 0.25) {
        at(7.5, `tick-${i}`)
        art('tick', x + 2, pop * 15 + 21, 2, pop)
      }
    }
  if (has('juggle'))
    for (let i = 0; i < propCount(w, GAP.juggle ?? 120); i += 1) {
      const pop = w.pops[i] ?? 0
      const x = propX(w, i, GAP.juggle ?? 120) - 8
      at(8, `tile-${i}`)
      rect(x, pop * 13, 16, 16 * mix('juggle'), TILES[i % TILES.length] ?? CLAY)
      rect(x + 5, pop * 13 + 5 * mix('juggle'), 6, 6 * mix('juggle'), '#FFFFFFCC')
    }
  if (has('ask'))
    for (let i = 0; i < propCount(w, GAP.ask ?? 130); i += 1) {
      const x = propX(w, i, GAP.ask ?? 130)
      at(9, `question-${i}`)
      if (Math.abs(x - W / 2) > 50) art('question', x - 6, 12 + Math.sin(w.t * 2.6 + i) * 7, 2.6, mix('ask'))
    }
  if (has('think'))
    for (let i = 0; i < Math.floor(W / 46); i += 1) {
      const glow = Math.max(0, Math.sin(w.t * 1.5 + noise(i) * 20))
      at(10, `spark-${i}`)
      rect(24 + i * 46 + noise(i + 5) * 20, 10 + noise(i + 11) * (H - 24), 4 * glow * mix('think'), 4 * glow * mix('think'), '#8B8F98')
    }
  if (has('crew')) {
    // One for each helper at work, as far as there is room to stand.
    const n = w.helpers > 0 ? Math.min(w.helpers, MOST_CREW, Math.max(3, Math.floor(W / 34))) : Math.max(3, Math.floor(W / 120))
    for (let i = 0; i < n; i += 1) {
      const span = W + 60
      const x = ((i * span) / n + w.t * 46) % span - 40
      const hop = Math.abs(Math.sin(w.t * 6 + i)) * 3
      const u = 2.2 * mix('crew')
      at(11, `load-${i}`)
      rect(x + 5 * mix('crew'), hop + 8 * u + 1, 16 * mix('crew'), 11 * mix('crew'), TILES[i % TILES.length] ?? CLAY)
      claude(12, `crew-${i}-`, { x, y: hop, u, stride: w.t * 5 + i, walk: 1, lean: 0, armL: -2, armR: -2, crouch: 0, squash: 0, gaze: 0.8, look: 'open', blink: 0 })
    }
  }

  // ---- the little Claude ----
  const surfing = has('surf') && w.held === null && !w.isFlying ? mix('surf') : 0
  const mid = w.x + BODY_W / 2
  const lift = w.y + w.raise + (surfing > 0 ? (water(w, mid) + 1) * surfing : 0)
  at(20, 'board')
  if (surfing > 0.05)
    for (let i = 0; i < 8; i += 1) rect(mid - 36 + i * 9, lift - 3 + (i - 3.5) * w.lean * 1.5 + (i === 0 || i === 7 ? 2 : 0), 9.6, 4.5 * surfing, '#F2C14E')
  const isAir = w.held !== null || w.isFlying
  const breath = Math.abs(w.vx) < 8 && !isAir ? Math.sin(w.t * (w.look === 'shut' ? 1.7 : 2.8)) * 0.022 : 0
  const base = claude(21, 'me-', {
    x: w.x, y: lift, u: U, stride: w.stride, walk: isAir || surfing > 0.5 ? 0 : clamp(Math.abs(w.vx) / 40, 0, 1),
    lean: w.lean, armL: w.armL, armR: w.armR, crouch: w.crouch, squash: w.squash + breath, gaze: w.gaze, look: w.look,
    blink: w.t % 3.7 < 0.13 ? 1 : 0, kick: isAir ? 1 : 0,
  })
  const crown = lift + (base + 6) * U * (1 + w.squash)

  // ---- in his hands, and in front ----
  at(22, 'cap')
  if (w.isWinter && Math.max(mix('done'), mix('sleep')) > 0.05) art('cap', w.x + 8 + w.lean * U * 1.4, crown - 1, 4, Math.max(mix('done'), mix('sleep')))
  at(23, 'book')
  if (has('read') && !isAir) art('book', w.x + 4, lift + 6, 3.1, mix('read'))
  at(24, 'lens')
  if (has('search') && !isAir) art('lens', w.dir > 0 ? w.x + BODY_W - 5 : w.x - 13, lift + 7 + Math.sin(w.t * 5) * 3, 3, mix('search'))
  at(25, 'laptop')
  if (has('write') && !isAir) {
    const lx = w.dir > 0 ? w.x + BODY_W - 2 : w.x - 24
    rect(lx, lift + 9, 26 * mix('write'), 3, '#8D949F')
    rect(w.dir > 0 ? lx + 23 : lx, lift + 11, 3, 17 * mix('write'), '#B4BAC4')
  }
  at(26, 'bubble')
  if (has('think') && !isAir) {
    const m = mix('think')
    const bx = clamp(w.x + BODY_W - 4, 0, W - 62)
    const by = Math.min(crown + 6, H - 21)
    rect(bx + 3, by, 52 * m, 18 * m, '#8B8F98')
    rect(bx, by + 3 * m, 58 * m, 12 * m, '#8B8F98')
    for (let i = 0; i < 3; i += 1) rect(bx + (13 + i * 13) * m, by + (6 + Math.max(0, Math.sin(w.t * 6 - i * 0.9)) * 4) * m, 6 * m, 6 * m, '#FFFFFF')
  }
  at(27, 'balls')
  if (has('juggle') && !isAir)
    for (let i = 0; i < 4; i += 1) {
      const p = (w.t * 0.85 + i / 4) % 1
      const isUp = p < 0.7
      const q = isUp ? p / 0.7 : 1 - (p - 0.7) / 0.3
      const h = isUp ? 14 + Math.sin(q * Math.PI) * (H - 34) : 10 - Math.sin(q * Math.PI) * 5
      rect(w.x - 3 + q * (BODY_W - 3), lift + h, 8 * mix('juggle'), 8 * mix('juggle'), TILES[i] ?? CLAY)
    }
  at(28, 'sign')
  if (has('ask')) {
    const m = mix('ask')
    rect(w.x + BODY_W + 14, w.raise, 4, 34 * m, '#8A6248')
    rect(w.x + BODY_W - 2, w.raise + 26 * m, 36 * m, 28 * m, '#3A3D44')
    art('question', w.x + BODY_W + 9, w.raise + 30 * m, 2.8, m)
  }
  if (has('surf')) {
    const m = mix('surf')
    const wide = Math.max(9, W / (isCoarse ? (w.place === null ? 44 : 22) : 110))
    for (let x = 0; x < W; x += wide) {
      const h = water(w, x + wide / 2)
      at(30, `sea-${x.toFixed(0)}`)
      rect(x, (h - 1) * m - 40, wide + (isCoarse ? 2 : 0.6), 40, '#4C9BD6')
      at(31, `foam-${x.toFixed(0)}`)
      if (h > 16) rect(x, (h - 1) * m, wide + (isCoarse ? 1.5 : 0.6), 2.4 * m, '#D6ECFA')
    }
  }
  for (const b of w.bits) {
    at(32, `bit-${b.id}`)
    const left = 1 - b.age / b.life
    const size = b.size * Math.min(1, left * 2.2)
    if (b.art !== undefined) art(b.art, b.x, b.y, size)
    else rect(b.x, b.y, size, size, b.color)
  }

  if (w.treat !== null) {
    at(33, 'treat')
    art('cookie', w.treat.x - 7, w.treat.y, 2.4)
  }
}
