import type { ClientModule, RenderElement } from 'claude-code'

import { clockOf, paintHim, visit } from './compose'
import { createPace, isDue } from './pace'
import { SWEEP, sweepAt, viewAt } from './when'
import type { Choice } from './when'
import { clamp, create, pointer, step } from './world'
import type { World } from './world'

export type PetProps = { scene: string; stamp: number; isWinter: boolean; ratio: number; helpers: number; choice: Choice; old: { choice: Choice; until: number } | null }
type State = { w: World; frame: number; props: { now: PetProps } }

const CELL = 8 // a column, in the world's pixels
const MOST = 96_000 // characters; a drawing past the app's limit is taken down whole
const short = (n: number) => Math.round(n * 1000) / 1000

// He changes clothes as the edge of the new scene passes him.
const placeOf = (props: PetProps, now: number, w: World) => {
  const view = viewAt(props.choice, now, props.old)
  if (view === null) return null
  return now - view.since < SWEEP && sweepAt(view, now, w.W) < w.x + 24 ? view.was : view.look
}

const Pet: ClientModule<PetProps, State> = (props, surface) => {
  const { Box } = surface.elements
  const row = CELL * props.ratio
  const W = Math.max(120, surface.columns * CELL)
  const H = Math.max(40, surface.rows * row)

  let state = surface.state
  if (state === undefined) {
    const made: State = { w: create(W, H), frame: 0, props: { now: props } }
    state = made
    let last = Date.now()
    let count = 0
    const pace = createPace(last)
    surface.every(16, () => {
      const now = Date.now()
      count += 1
      const isTime = isDue(pace, now, 16)
      if (surface.isMotionReduced) return
      // Nobody looking: rest, and spare the battery.
      if (!surface.isWindowFocused && count % 6 !== 0) { last = now; return }
      if (!isTime) return
      visit(made.w, placeOf(made.props.now, now, made.w), clockOf(now))
      // A late picture catches up in small steps, so he keeps his speed.
      for (let left = clamp((now - last) / 1000, 0.004, 0.4); left > 0; left -= 0.05) step(made.w, Math.max(0.004, Math.min(0.05, left)))
      last = now
      surface.setState({ ...made, frame: count })
    })
    surface.onPointer(e => pointer(made.w, e.type, (e.fine?.x ?? e.x + 0.5) * CELL, (e.fine?.y ?? e.y + 0.5) * CELL * made.props.now.ratio))
    surface.setState(made)
  }

  const w = state.w
  if (state.props.now.stamp !== props.stamp || w.scene !== props.scene) {
    w.scene = props.scene
    w.since = w.t
    w.callX = null
  }
  state.props.now = props
  w.isWinter = props.isWinter
  w.helpers = props.helpers
  w.W = W
  w.H = H
  const isFirst = w.clock === 0
  const now = Date.now()
  if (isFirst || surface.isMotionReduced) visit(w, placeOf(props, now, w), surface.isMotionReduced ? 12 : clockOf(now))
  if (w.place !== null) w.isWinter = false
  if (w.spot !== null && (isFirst || surface.isMotionReduced)) w.x = clamp(w.spot.x, 8, W - 56)

  const out: RenderElement[] = []
  // y is up from the floor, so everything stands on the message box.
  let size = 0
  paintHim(w, w.place, w.clock, (_tag, _part, _z, x, y, wide, high, color) => {
    if (wide < 0.4 || high < 0.4 || x > W || x + wide < 0 || size > MOST) return
    const at = { left: short(x / CELL), top: short((H - y - high) / row), width: short(wide / CELL), height: short(high / row) }
    size += 96 + `${at.left}${at.top}${at.width}${at.height}`.length + color.length
    out.push(<Box position="absolute" {...at} backgroundColor={color} />)
  })

  return <Box width="100%" height="100%" overflow="hidden">{out}</Box>
}

export default Pet
