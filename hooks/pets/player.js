// Plays Momo, Disco, Kaku and the wizard. No dependencies. NOTES.md explains how to use it.
// Everything is measured from the point between the feet, on the floor: x to the right, y DOWN, so heads are negative.

export const CHARACTERS = { momo: 'Momo', disco: 'Disco', kaku: 'Kaku', wizard: 'Oops' } // id: the name people see
export const MOVES = ['idle', 'think', 'write', 'ask', 'done', 'sleep', 'run', 'crew', 'juggle', 'read', 'search', 'surf', 'oops', 'dance']
export const FPS = 24, FRAMES = 48 // every move is a 2 second loop

// One clear frame per move, for reduced motion and for still pictures.
const STILL = { idle: 30, think: 10, read: 34, write: 27, search: 22, run: 5, surf: 20, juggle: 12, crew: 14, ask: 30, oops: 26, done: 14, sleep: 12, dance: 9 }
const STILL_OWN = { momo: { idle: 4, done: 11, run: 3 }, disco: { oops: 16, done: 5, run: 12 }, kaku: { idle: 6, done: 18, search: 20 }, wizard: { idle: 6, write: 42 } }
export const stillFrame = (ch, move) => STILL_OWN[ch.id]?.[move] ?? STILL[move]
export const frameAt = (ch, move, t, still = false) => still ? stillFrame(ch, move) : Math.floor(t * FPS) % FRAMES

const LETTERS = (() => { let s = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ'; for (let c = 0xC0; c < 0x130; c++) { const h = String.fromCharCode(c); if (/\p{L}/u.test(h)) s += h } return s })()
const INK = '#2b1f2e'

// One part as a list of colour numbers, row by row. -1 is empty.
const grids = new WeakMap()
export function partGrid(ch, i) {
  let all = grids.get(ch); if (!all) grids.set(ch, all = [])
  if (all[i]) return all[i]
  const [, w, art] = ch.p[i], g = []
  for (const m of art.matchAll(/([^\d])(\d*)/g)) for (let n = +m[2] || 1; n--;) g.push(m[1] === '-' ? g[g.length - w] ?? -1 : m[1] === '.' ? -1 : LETTERS.indexOf(m[1]))
  return all[i] = g
}

// The parts of one frame, back to front: { name, x, y, w, h, colours }. swap[name] = null hides a part;
// swap[name] = { w, h, colours, dx, dy } draws other art in its place. colours is one '#rrggbb' or null per pixel.
export function parts(ch, move, frame, swap = {}) {
  const f = ch.f[move][frame], out = []
  for (let i = 0; i < f.length; i += 3) {
    const [n, w] = ch.p[f[i]], name = ch.n[n], s = swap[name]
    if (s === null) continue
    if (s) { out.push({ name, x: f[i + 1] + (s.dx ?? 0), y: f[i + 2] + (s.dy ?? 0), w: s.w, h: s.h, colours: s.colours }); continue }
    const g = partGrid(ch, f[i])
    out.push({ name, x: f[i + 1], y: f[i + 2], w, h: g.length / w, colours: g.map(c => c < 0 ? null : ch.c[c]) })
  }
  return out
}

// All parts laid into one picture.
export function picture(list) {
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9
  for (const p of list) { x0 = Math.min(x0, p.x); y0 = Math.min(y0, p.y); x1 = Math.max(x1, p.x + p.w); y1 = Math.max(y1, p.y + p.h) }
  const w = x1 - x0, h = y1 - y0, px = new Array(w * h).fill(null)
  for (const p of list) p.colours.forEach((c, k) => { if (c) px[(p.y - y0 + (k / p.w | 0)) * w + p.x - x0 + k % p.w] = c })
  return { x: x0, y: y0, w, h, px }
}

// A picture as few flat boxes [x, y, w, h, colour]. Big areas go first and details are painted on top,
// so a box may cover pixels that a later box repaints. Colours with alpha never overlap anything.
export function cover({ x: X, y: Y, w: W, h: H, px }) {
  const count = new Map(); for (const c of px) if (c) count.set(c, (count.get(c) ?? 0) + 1)
  const order = [...count.keys()].sort((a, b) => (b === INK) - (a === INK) || count.get(b) - count.get(a))
  const rank = new Map(order.map((c, k) => [c, k])), R = new Int16Array(W * H), need = new Uint8Array(W * H), out = []
  px.forEach((c, i) => { R[i] = c ? rank.get(c) : -1 })
  const alpha = order.map(c => c.length > 7)
  order.forEach((colour, k) => {
    for (let i = 0; i < R.length; i++) need[i] = R[i] === k ? 1 : 0
    const ok = i => alpha[k] ? R[i] === k : R[i] >= k && !alpha[R[i]]
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      if (!need[y * W + x]) continue
      let top = 0, box = null
      for (let l = x; l >= 0 && ok(y * W + l); l--) {
        let lim = W - l, got = 0
        for (let b = 0; y + b < H; b++) {
          const o = (y + b) * W + l; let a = 0
          while (a < lim && ok(o + a)) a++
          if (a <= x - l) break
          if (a < lim) { lim = a; got = 0; for (let q = 0; q < b; q++) for (let r = 0; r < a; r++) got += need[(y + q) * W + l + r] }
          let row = 0; for (let r = 0; r < a; r++) row += need[o + r]
          got += row
          if (row && got > top) { top = got; box = [l, b + 1, lim] }
        }
      }
      const [l, b, lim] = box; let lo = lim, hi = 0
      for (let q = 0; q < b; q++) for (let r = 0; r < lim; r++) { const i = (y + q) * W + l + r; if (need[i]) { need[i] = 0; if (r < lo) lo = r; if (r > hi) hi = r } }
      out.push([X + l + lo, Y + y, hi - lo + 1, b, colour])
    }
  })
  return out
}

// The boxes of one frame. Kept after the first time, so a loop is only worked out once.
const kept = new WeakMap()
export function boxes(ch, move, frame, { swap, swapKey = '', flip = false } = {}) {
  let all = kept.get(ch); if (!all) kept.set(ch, all = new Map())
  const key = `${move} ${frame} ${flip} ${swapKey}` // give each outfit its own swapKey
  let b = all.get(key)
  if (!b) { b = cover(picture(parts(ch, move, frame, swap))); if (flip) b = b.map(([x, y, w, h, c]) => [-x - w, y, w, h, c]); all.set(key, b) }
  return b
}

// R(x, y, w, h, colour) paints one box, y counted down from the top of the strip.
export function draw(R, ch, move, t, cx, floor, options = {}) {
  for (const [x, y, w, h, c] of boxes(ch, move, frameAt(ch, move, t, options.still), options)) R(cx + x, floor + y, w, h, c)
}

// Where to hang a hat, put something in a hand, or grab the character.
export function holds(ch, move, frame, flip = false) {
  const h = ch.h[move][frame], at = i => ({ x: flip ? -h[i] : h[i], y: h[i + 1] })
  const [a, b, c, d] = [at(2), at(4), at(6), at(8)]
  return { top: at(0), left: flip ? b : a, right: flip ? a : b, leftFoot: flip ? d : c, rightFoot: flip ? c : d }
}

// Our guess at what boxes cost in one live drawing frame. Measure the real thing and correct this.
export const cost = (list, cx = 0, floor = 78) => list.reduce((s, [x, y, w, h, c]) => s + 1 + JSON.stringify({ type: 'Box', props: { position: 'absolute', left: (cx + x) / 8, top: (floor + y) / 20, width: w / 8, height: h / 20, backgroundColor: c } }).length, 0)

// A still drawing for places without the live strip.
export function toSvg(ch, move, frame = stillFrame(ch, move), options = {}) {
  const b = boxes(ch, move, frame, options), x0 = Math.min(...b.map(v => v[0])), y0 = Math.min(...b.map(v => v[1])), x1 = Math.max(...b.map(v => v[0] + v[2])), y1 = Math.max(...b.map(v => v[1] + v[3]))
  let s = '', last = null
  for (const [x, y, w, h, c] of b) { if (c !== last) { if (last) s += '"/>'; s += `<path fill="${c}" d="`; last = c } s += `M${x} ${y}h${w}v${h}h-${w}z` }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x0} ${y0} ${x1 - x0} ${y1 - y0}" shape-rendering="crispEdges">${s}"/></svg>`
}
