// A drawing as SVG outlines: every colour is one path, bigger areas first and details on
// top. It weighs about a third less than the same drawing as boxes.
import { partGrid } from './player.mjs'
import type { Art } from './player.mjs'

const INK = '#2b1f2e' // goes under everything, so lines need no tracing of their own
const STEP = 200 // drawings waiting their turn are parked this far apart, above the picture

const trace = (on: (x: number, y: number) => boolean, W: number, H: number) => {
  const V = W + 1
  // The four ways along an edge: right, down, left, up, with the shape on the right hand.
  const ways = [new Set<number>(), new Set<number>(), new Set<number>(), new Set<number>()] as const
  for (let y = 0; y < H; y += 1)
    for (let x = 0; x < W; x += 1) {
      if (!on(x, y)) continue
      if (!on(x, y - 1)) ways[0].add(y * V + x)
      if (!on(x + 1, y)) ways[1].add(y * V + x + 1)
      if (!on(x, y + 1)) ways[2].add((y + 1) * V + x + 1)
      if (!on(x - 1, y)) ways[3].add((y + 1) * V + x)
    }
  const by = [1, V, -1, -V] as const
  let d = ''
  let px = 0
  let py = 0
  for (const start of ways[0]) {
    let at = start
    let way = 0
    let run = 0
    const legs: [number, number][] = []
    for (;;) {
      if (ways[way]?.delete(at)) { at += by[way] as number; run += 1; continue }
      legs.push([way, run])
      run = 0
      const right = (way + 1) % 4
      const left = (way + 3) % 4
      if (ways[right]?.has(at)) way = right
      else if (ways[left]?.has(at)) way = left
      else break
    }
    legs.pop() // the way home is what z is for
    const x = start % V
    const y = Math.floor(start / V)
    d += d === '' ? `M${x} ${y}` : `m${x - px}${y < py ? '' : ' '}${y - py}`
    px = x
    py = y
    for (const [w, n] of legs) d += `${w % 2 === 1 ? 'v' : 'h'}${w > 1 ? -n : n}`
    d += 'z'
  }
  return d
}

const inks = new WeakMap<Art, Map<number, string>>()
// One part of a character, with each colour as a class: `styleOf` says what they are.
export const inked = (ch: Art, part: number): string => {
  let all = inks.get(ch)
  if (all === undefined) inks.set(ch, (all = new Map()))
  let out = all.get(part)
  if (out !== undefined) return out
  const W = ch.p[part]?.[1] ?? 1
  const grid = partGrid(ch, part)
  const H = grid.length / W
  const count = new Map<number, number>()
  for (const c of grid) if (c >= 0) count.set(c, (count.get(c) ?? 0) + 1)
  const order = [...count.keys()].sort((a, b) => Number(ch.c[b] === INK) - Number(ch.c[a] === INK) || (count.get(b) ?? 0) - (count.get(a) ?? 0))
  const rank = new Map(order.map((c, k) => [c, k]))
  const at = (x: number, y: number) => (x < 0 || y < 0 || x >= W || y >= H ? -1 : (rank.get(grid[y * W + x] as number) ?? -1))
  const isSolid = order.map(c => (ch.c[c] ?? '').length <= 7)
  out = order.map((c, k) => {
    const own = trace((x, y) => at(x, y) === k, W, H)
    const under = isSolid[k] === true ? trace((x, y) => { const v = at(x, y); return v >= k && isSolid[v] === true }, W, H) : own
    return `<path class="${classOf(c)}" d="${under.length <= own.length ? under : own}"/>`
  }).join('')
  all.set(part, out)
  return out
}

const LETTERS = 'abcdefghijklnopqrtuvwxyz' // m and s are taken by the scenery
const classOf = (c: number) => `${LETTERS[c % LETTERS.length]}${c < LETTERS.length ? '' : Math.floor(c / LETTERS.length)}`
export const styleOf = (ch: Art, shade: (color: string) => string) => ch.c.map((c, i) => `.${classOf(i)}{fill:${shade(c).slice(0, 7)}${c.length > 7 ? `;fill-opacity:${(Number.parseInt(c.slice(7), 16) / 255).toFixed(2)}` : ''}}`).join('')

// Frame 0 again, standing still: without the lines and the dust of the way there.
export const REST = -1
const WIND: ReadonlySet<string> = new Set(['speed lines', 'dust'])

type Piece = { part: number; x: number; y: number }
const piecesOf = (ch: Art, move: string, frame: number, hidden: ReadonlySet<string>) => {
  const list = ch.f[move]?.[frame] ?? []
  const out: Piece[] = []
  for (let i = 0; i < list.length; i += 3) {
    const part = list[i] as number
    if (!hidden.has(ch.n[ch.p[part]?.[0] ?? 0] ?? '')) out.push({ part, x: list[i + 1] as number, y: list[i + 2] as number })
  }
  return out
}

export const stillInk = (ch: Art, move: string, frame: number, hidden: ReadonlySet<string>) =>
  piecesOf(ch, move, frame, hidden).map(p => `<g transform="translate(${p.x} ${p.y})">${inked(ch, p.part)}</g>`).join('')

// A run of pictures: which frames, over how long, from when, and whether it goes round.
export type Reel = { frames: readonly number[]; secs: number; begin: number; isLoop: boolean }
export const sec = (n: number) => `${Math.round(n * 1000) / 1000}s`

// Each part is a strip of all its shapes, slid along so that one shows at a time.
export const flick = (ch: Art, move: string, hidden: ReadonlySet<string>, reels: readonly Reel[]): string => {
  const nameOf = (p: Piece) => ch.p[p.part]?.[0] ?? 0
  const wanted = [...new Set(reels.flatMap(r => r.frames))]
  const shots = new Map(wanted.map(f => [f, f === REST ? piecesOf(ch, move, 0, new Set([...hidden, ...WIND])) : piecesOf(ch, move, f, hidden)]))
  // One place in the pile for every part, whatever order the frames put them in.
  const slots: { name: number; shown: Map<number, Piece> }[] = []
  for (const [f, list] of shots) {
    let from = 0
    for (const p of list) {
      let k = slots.findIndex((s, i) => i >= from && s.name === nameOf(p))
      if (k < 0) { k = from; slots.splice(k, 0, { name: nameOf(p), shown: new Map() }) }
      slots[k]?.shown.set(f, p)
      from = k + 1
    }
  }
  return slots.map(({ shown }) => {
    const sheet = [...new Set([...shown.values()].map(p => p.part))]
    const at = (f: number) => {
      const p = shown.get(f)
      return p === undefined ? '0 -99' : `${p.x} ${p.y + STEP * (sheet.indexOf(p.part) + 1)}`
    }
    const moves = reels.map(r => {
      const values = r.frames.map(at)
      if (reels.length === 1 && values.every(v => v === values[0])) return ''
      return `<animateTransform attributeName="transform" type="translate" calcMode="discrete" begin="${sec(r.begin)}" dur="${sec(r.secs)}" ${r.isLoop ? 'repeatCount="indefinite"' : 'fill="freeze"'} values="${values.join(';')}"/>`
    }).join('')
    const drawn = sheet.map((part, k) => `<g transform="translate(0 ${-STEP * (k + 1)})">${inked(ch, part)}</g>`).join('')
    return `<g transform="translate(${at(reels[0]?.frames[0] ?? 0)})">${moves}${drawn}</g>`
  }).join('')
}
