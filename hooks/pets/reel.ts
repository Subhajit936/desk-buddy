// A chubby character for the apps that take pictures: VS Code, the phone, the browser.
// Each picture holds one thing he does. Most go round for ever, so nothing is sent
// again until he does something else.
import { ART } from '../art'
import { backdrop } from '../clip'
import { clockOf } from '../compose'
import type { Ask, Film } from '../film'
import { num, shape } from '../svg'
import type { Look } from '../worlds/stage.mjs'
import { FPS, FRAMES, stillFrame } from './player.mjs'
import type { Art } from './player.mjs'
import { REST, flick, sec, stillInk, styleOf } from './outline'
import type { Reel } from './outline'
import { ROCK_S, board, boatRise, hull, isAboard, mast, riseOf, tint } from './place'
import { FLOOR, STAGE, SWAY_S, act, createWalker, edgesOf, feed, feetOf, go, optionsFor, pat, progress, reachOf, restOf, rollAt, roomFor, shotOf, step, swayOf, wayOf } from './walk'
import type { Trip, Walker } from './walk'

export type PetFilm = Film & { helpers: number }

const MOST = 125_000
const LONG_S = 600
const TICK = 1 / 30

const every = (n: number, skip: number) => Array.from({ length: Math.round(n / skip) }, (_, i) => Math.floor(i * skip + 1e-6))
const slide = (xs: readonly number[], secs: number, begin: number, isLoop: boolean) =>
  `<animateTransform attributeName="transform" type="translate" begin="${sec(begin)}" dur="${sec(secs)}" ${isLoop ? 'repeatCount="indefinite"' : 'fill="freeze"'} values="${xs.map(x => `${num(x)} ${FLOOR}`).join(';')}"/>`

const heart = ART.heart.map(([x, y, w, h, color]) => `<path fill="${color}" d="M${x * 2 - 5} ${y * 2 - 5}h${w * 2}v${h * 2}h${-w * 2}z"/>`).join('')
const cookie = ART.cookie.map(([x, y, w, h, color]) => `<path fill="${color}" d="M${num(x * 2.4 - 7)} ${num(y * 2.4)}h${num(w * 2.4 + 0.3)}v${num(h * 2.4 + 0.3)}h${num(-w * 2.4 - 0.3)}z"/>`).join('')
const COOKIE_H = Math.max(...ART.cookie.map(([, y, , h]) => y + h)) * 2.4

const specks = (w: Walker) => w.bits.map(b => {
  const path: string[] = []
  let { x, y, vy } = b
  let { vx } = b
  const left = b.life - b.age
  const n = Math.max(2, Math.round(left * 12))
  for (let i = 0; i <= n; i += 1) {
    path.push(`${num(x)} ${num(FLOOR - y)}`)
    vy -= (b.fall * left) / n
    x += (vx * left) / n
    y += (vy * left) / n
    if (y < 0 && b.fall > 0) { y = 0; vy = 0; vx *= 0.6 }
  }
  return `<g transform="translate(0 -99)"><animateTransform attributeName="transform" type="translate" dur="${sec(left)}" values="${path.join(';')}"/>${b.color === 'heart' ? heart : `<path fill="${b.color}" d="M0 0h3v3h-3z"/>`}</g>`
}).join('')

const crumb = (w: Walker) => {
  if (w.treat === null) return ''
  const x = num(w.treat.x)
  const floor = num(FLOOR - COOKIE_H)
  return `<g transform="translate(${x} ${floor})"><animateTransform attributeName="transform" type="translate" dur=".45s" calcMode="spline" keyTimes="0;1" keySplines=".5 0 1 .6" values="${x} -20;${x} ${floor}"/>${cookie}</g>`
}

type Take = { inside: string; secs: number }

// Up and down with the water.
const rocking = (inside: string, at: (t: number) => number, t: number) => {
  const ys = Array.from({ length: 13 }, (_, i) => -at(t + (i / 12) * ROCK_S))
  return `<g transform="translate(0 ${num(ys[0] as number)})"><animateTransform attributeName="transform" type="translate" dur="${sec(ROCK_S)}" repeatCount="indefinite" values="${ys.map(y => `0 ${num(y)}`).join(';')}"/>${inside}</g>`
}
// He and whatever carries him, around the spot between his feet.
const carried = (ch: Art, w: Walker, move: string, him: string, look: Look | null, t: number) => {
  if (look === null || w.afloat <= 0 && !w.isBoat) return him
  const room = Math.max(0, FLOOR - 1 - reachOf(ch, move).top)
  const he = rocking(him, at => Math.min(room, riseOf(look, w.W, at)), t)
  if (!isAboard(w)) return he
  const from = boatRise(look, w.W, t)
  const part = (list: [number, number, number, number, string][]) => rocking(shape(list.map(([x, y, a, b, c]) => [x - Math.round(w.x), y - FLOOR, a, b, c])), at => boatRise(look, w.W, at) - from, t)
  return part(mast(w, look, t)) + he + part(hull(w, look, t))
}

const rolling = (ch: Art, w: Walker, trip: Trip, skip: number, hidden: ReadonlySet<string>, look: Look | null, t: number): Take => {
  const [lo, hi] = edgesOf(w)
  const record = (legs: readonly Trip[]) => {
    const frames: number[] = []
    const xs: number[] = []
    for (const leg of legs) {
      const n = Math.max(2, Math.round(leg.secs * FPS))
      for (let i = 0; i < n; i += 1) {
        const f = Math.floor((((rollAt(leg, leg.from + ((i + 0.5) / n) * leg.secs) % 2) + 2) % 2) * 24) % FRAMES
        frames.push(Math.floor(Math.floor(f / skip + 1e-6) * skip + 1e-6))
      }
      for (let i = 0; i <= n; i += 2) xs.push(leg.x0 + (leg.x1 - leg.x0) * progress(leg, leg.from + (i / n) * leg.secs))
    }
    return { frames, xs }
  }
  const side = (flip: boolean) => (flip ? '-1 1' : '1 1')
  const begin = trip.from - w.t
  const first = record([trip])
  let slides = slide(first.xs, trip.secs, begin, false)
  let turns = ''
  const reels: Reel[] = [{ frames: first.frames, secs: trip.secs, begin, isLoop: false }]
  const isLap = w.scene === 'run' && trip.then === null
  if (isLap) {
    // From this edge to the other and back, for as long as it takes. In the same
    // picture, as a new one would only arrive a moment later.
    const at: Walker = { ...w, x: trip.x1, t: trip.from + trip.secs }
    go(at, trip.x1 > w.W / 2 ? lo : hi)
    const out = at.trip as Trip
    const lap = record([out, { ...out, x0: out.x1, x1: out.x0, flip: !out.flip }])
    const secs = out.secs * 2
    const from = begin + trip.secs
    slides += slide(lap.xs, secs, from, true)
    reels.push({ frames: lap.frames, secs, begin: from, isLoop: true })
    turns = `<animateTransform attributeName="transform" type="scale" calcMode="discrete" begin="${sec(from)}" dur="${sec(secs)}" repeatCount="indefinite" values="${side(out.flip)};${side(!out.flip)}"/>`
  } else first.frames.push(REST) // the end of a trip is upright, with the wind gone
  const going = w.isBoat
    ? `<g transform="translate(${-feetOf(ch, 'dance')} 0)">${flick(ch, 'dance', hidden, [{ frames: every(FRAMES, skip), secs: 2, begin: -(w.t % 2), isLoop: true }])}</g>`
    : `<g transform="scale(${side(trip.flip)})">${turns}<g transform="translate(${-feetOf(ch, 'run')} 0)">${flick(ch, 'run', hidden, reels)}</g></g>`
  return {
    inside: `<g transform="translate(${num(w.x)} ${FLOOR})">${slides}${carried(ch, w, w.isBoat ? 'dance' : 'run', going, look, t)}</g>`,
    secs: isLap ? LONG_S : trip.from + trip.secs - w.t,
  }
}

const standing = (ch: Art, w: Walker, skip: number, hidden: ReadonlySet<string>, look: Look | null, t: number): Take => {
  const gone = w.t - w.since
  const loop = (frames: number[], begin: number): Reel => ({ frames, secs: (frames.length * skip) / FPS, begin, isLoop: true })
  const [from, to] = wayOf(w.who).after
  const rest = every(to - from + 1, skip).map(i => restOf(w.who, i))
  let reels: Reel[]
  if (w.move === 'dizzy') reels = [loop(rest, -gone)]
  else if (w.move === 'oops') {
    const first = (to + 1) / FPS // the accident itself, once
    const after = loop(rest, first - gone)
    reels = gone < first ? [{ frames: every(to + 1, skip), secs: first, begin: -gone, isLoop: false }, after] : [after]
  } else reels = [loop(every(FRAMES, skip), -(gone % 2))]
  const move = w.move === 'dizzy' ? 'oops' : w.move
  const drawn = `<g transform="translate(${-feetOf(ch, move)} 0)">${flick(ch, move, hidden, reels)}</g>`
  let sway = ''
  if (w.move === 'surf' && swayOf(ch, w.W) > 1) {
    const [lo, hi] = roomFor(ch, 'surf', w.W)
    const wide = swayOf(ch, w.W)
    const mid = Math.max(lo + wide, Math.min(hi - wide, w.base))
    sway = slide(Array.from({ length: 33 }, (_, i) => mid + wide * Math.sin((i / 32) * Math.PI * 2)), SWAY_S, -(gone % SWAY_S), true)
  }
  const until = w.move === 'dizzy' ? w.dizzyUntil : w.move === 'dance' ? w.danceUntil : w.move === 'idle' && w.scene !== 'think' ? w.restUntil : w.t + LONG_S
  return { inside: `<g transform="translate(${num(w.x)} ${FLOOR})">${sway}${carried(ch, w, move, drawn, look, t)}</g>`, secs: until - w.t }
}

const develop = (ch: Art, w: Walker, skip: number, look: Look | null, t: number) => {
  const { options } = shotOf(w, ch)
  const hidden = new Set(Object.entries(options.swap ?? {}).filter(([, to]) => to === null).map(([name]) => name))
  const take = w.trip === null ? standing(ch, w, skip, hidden, look, t) : rolling(ch, w, w.trip, skip, hidden, look, t)
  const calm = shotOf(w, ch, true)
  const boat = (list: [number, number, number, number, string][]) => shape(list)
  const inside =
    `<style>.st{display:none}@media(prefers-reduced-motion:reduce){.mv{display:none}.st{display:inline}}${styleOf(ch, tint(look))}</style>` +
    `<g class="mv">${crumb(w)}${take.inside}${specks(w)}</g><g class="st">${boat(mast(w, look, t))}<g transform="translate(${calm.x} ${FLOOR - calm.lift})">${stillInk(ch, calm.move, stillFrame(ch, calm.move), hidden)}</g>${boat(hull(w, look, t))}</g>`
  return { inside, secs: take.secs }
}

const SCENE = '<style>.s{display:none}@media(prefers-reduced-motion:reduce){.m{display:none}.s{display:inline}}</style>'
const wrap = (W: number, inside: string) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${STAGE}">${inside}</svg>`
const TAIL_S = 2 // a new picture takes a moment to arrive

// He and the place, in one picture: these apps do not lay one over another. He comes
// first, and the place moves for as long as there is room.
const merge = (ch: Art, w: Walker, look: Look, now: number) => {
  const t = clockOf(now)
  const takes = new Map<number, ReturnType<typeof develop>>()
  const him = (skip: number) => {
    let take = takes.get(skip)
    if (take === undefined) takes.set(skip, (take = develop(ch, w, skip, look, t)))
    return take
  }
  // How long the place moves, how much detail it may lose, and the least smooth he may get for it.
  for (const [secs, rough, worst] of [[8, 1, 2], [4, 4, 3], [0.4, 4, 8]] as const) {
    const land = backdrop(look, w.W, t, secs + (secs > 1 ? TAIL_S : 0), true, rough)
    const room = MOST - land.behind.length - land.front.length - SCENE.length - 200
    for (const skip of [1, 2, 2.4, 3, 4, 6, 8]) {
      if (skip > worst) break
      const take = him(skip)
      if (take.inside.length <= room || skip === 8) return { svg: wrap(w.W, SCENE + land.behind + take.inside + land.front), secs: Math.min(take.secs, secs > 1 ? secs : LONG_S) }
    }
  }
  return { svg: wrap(w.W, him(8).inside), secs: 5 }
}

const catchUp = (film: PetFilm, ch: Art, now: number): Walker => {
  const w = JSON.parse(film.from) as Walker
  // A new picture takes a moment to arrive. He waits for it, rather than leap ahead.
  let left = Math.min(film.lastsMs, Math.max(0, now - film.madeAt)) / 1000
  for (; left > 0.0005; left -= TICK) step(w, ch, Math.min(TICK, left))
  return w
}

export const shootPet = (last: PetFilm | null, ask: Ask, ch: Art): PetFilm => {
  const w = last === null ? createWalker(ask.W, 1 + (Math.floor(ask.now) % 99_991), ch.id) : catchUp(last, ch, ask.now)
  if (w.W !== ask.W) {
    w.W = ask.W
    w.trip = null
    const [lo, hi] = edgesOf(w)
    w.x = Math.max(lo, Math.min(hi, w.x))
  }
  w.helpers = ask.helpers
  act(w, ask.scene, ask.stamp)
  if (last !== null && last.actStamp !== ask.actStamp) {
    if (ask.act === 'pet') pat(w)
    if (ask.act === 'feed') feed(w)
  }
  const t = clockOf(ask.now)
  board(w, ask.look, t)
  // Lets him decide what to do now.
  step(w, ch, 0.001)
  const from = JSON.stringify(w)
  // As smooth as fits: 24 pictures a second, or else 12, 10 or 8.
  let made = { svg: '', secs: 0 }
  if (ask.look !== null) made = merge(ch, w, ask.look, ask.now)
  else for (const skip of [1, 2, 2.4, 3, 4]) {
    const him = develop(ch, w, skip, null, t)
    made = { svg: wrap(w.W, him.inside), secs: him.secs }
    if (made.svg.length <= MOST) break
  }
  return {
    svg: made.svg, scene: ask.scene, W: ask.W, H: STAGE, stamp: ask.stamp, actStamp: ask.actStamp, isWinter: ask.isWinter, madeAt: ask.now,
    lastsMs: Math.max(120, Math.round(made.secs * 1000)), from, seed: 0, look: JSON.stringify(ask.look), helpers: ask.helpers,
  }
}
export const isCrewStale = (film: PetFilm, ask: Ask) => ask.scene === 'crew' && optionsFor('', 'crew', film.helpers) !== optionsFor('', 'crew', ask.helpers)
