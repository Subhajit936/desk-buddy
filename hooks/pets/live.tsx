import type { ClientSurface, RenderElement } from 'claude-code'

import { clockOf } from '../compose'
import { createPace, isDue } from '../pace'
import { SWEEP, sweepAt, viewAt } from '../when'
import type { Choice } from '../when'
import { board, hull, mast, over, tint } from './place'
import { boxes } from './player.mjs'
import type { Art } from './player.mjs'
import { FLOOR, STAGE, act, createWalker, edgesOf, paintBits, point, shotOf, step } from './walk'
import type { Shot, Walker } from './walk'

export type LiveProps = { scene: string; stamp: number; ratio: number; helpers: number; choice: Choice; old: { choice: Choice; until: number } | null }
export type LiveState = { w: Walker; props: { now: LiveProps }; frame: number }

const CELL = 8 // a column, in pixels
const MOST = 96_000 // characters; a drawing past the app's limit is taken down whole
const short = (n: number) => Math.round(n * 1000) / 1000
const seen = (s: Shot) => `${s.move} ${s.frame} ${s.x} ${s.lift} ${s.options.swapKey ?? ''} ${s.options.flip === true}`

// Where he is. The edge of a new scene takes him along as it passes him.
const placeOf = (props: LiveProps, now: number, w: Walker) => {
  const view = viewAt(props.choice, now, props.old)
  if (view === null) return null
  return now - view.since < SWEEP && sweepAt(view, now, w.W) < w.x ? view.was : view.look
}

// One chubby character, alive. Each has a module of its own, so only the art in use is loaded.
export const live = (ch: Art, props: LiveProps, surface: ClientSurface<LiveState>): RenderElement => {
  const { Box } = surface.elements
  const W = Math.max(120, surface.columns * CELL)
  let { state } = surface
  if (state === undefined) {
    const made: LiveState = { w: createWalker(W, 1 + (Date.now() % 99_991), ch.id), props: { now: props }, frame: 0 }
    state = made
    const { w } = made
    let last = Date.now()
    let count = 0
    const pace = createPace(last)
    let shown = ''
    surface.every(16, () => {
      count += 1
      const isTime = isDue(pace, Date.now(), 16)
      if (surface.isMotionReduced) return
      // Nobody looking: fewer pictures, at the same pace.
      if (!surface.isWindowFocused && count % 6 !== 0) return
      if (!isTime) return
      const now = Date.now()
      let left = Math.min(0.4, (now - last) / 1000)
      last = now
      const look = placeOf(made.props.now, now, w)
      board(w, look, clockOf(now))
      for (; left > 0.0005; left -= 0.02) step(w, ch, Math.min(0.02, left))
      const shot = shotOf(w, ch)
      // Rain falls and water moves whatever he does: thirty pictures a second then.
      const isLively = look !== null && (look.wx !== 'clear' || look.place === 'open')
      const is = w.bits.length > 0 ? `${count}` : `${seen(shot)} ${isLively ? count >> 1 : ''}`
      if (is !== shown) {
        shown = is
        surface.setState({ ...made, frame: count })
        return
      }
      // A quiet moment: work out the next picture before it is wanted.
      boxes(ch, shot.move, (shot.frame + 1 + (count % 6)) % 48, shot.options)
    })
    surface.onPointer(e => {
      if (surface.isMotionReduced) return
      point(w, ch, e.type, (e.fine?.x ?? e.x + 0.5) * CELL, (e.fine?.y ?? e.y + 0.5) * CELL * made.props.now.ratio)
    })
    surface.setState(made)
  }
  const { w } = state
  state.props.now = props
  if (w.W !== W) {
    w.W = W
    const [lo, hi] = edgesOf(w)
    w.x = Math.max(lo, Math.min(hi, w.x))
    if (w.trip !== null) w.trip = null
  }
  w.helpers = props.helpers
  act(w, props.scene, props.stamp)

  const row = CELL * props.ratio
  const out: RenderElement[] = []
  let size = 0
  const paint = (x: number, y: number, wide: number, high: number, color: string) => {
    if (wide < 0.4 || high < 0.4 || x > W || x + wide < 0 || y > STAGE || y + high < 0 || size > MOST) return
    const at = { left: short(x / CELL), top: short(y / row), width: short(wide / CELL), height: short(high / row) }
    size += 96 + `${at.left}${at.top}${at.width}${at.height}`.length + color.length
    out.push(<Box position="absolute" {...at} backgroundColor={color} />)
  }
  const now = Date.now()
  const look = placeOf(props, now, w)
  const t = surface.isMotionReduced ? 12 : clockOf(now)
  board(w, look, t)
  const shade = tint(look)
  const shot = shotOf(w, ch, surface.isMotionReduced)
  for (const b of mast(w, look, t)) paint(...b)
  // Painted in the order given. What is see-through is his shadow, and that stays on the floor.
  for (const [x, y, wide, high, color] of boxes(ch, shot.move, shot.frame, shot.options)) paint(shot.x + x, FLOOR + y - (color.length > 7 ? 0 : shot.lift), wide, high, shade(color))
  for (const b of hull(w, look, t)) paint(...b)
  over(w, look, t, paint)
  if (!surface.isMotionReduced) paintBits(w, paint)
  return <Box width="100%" height="100%" overflow="hidden">{out}</Box>
}
