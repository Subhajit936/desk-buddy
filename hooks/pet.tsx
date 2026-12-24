import type { ClientModule, RenderElement } from 'claude-code'

import { paint } from './paint'
import { clamp, create, pointer, step } from './world'
import type { World } from './world'

export type PetProps = { scene: string; stamp: number; isWinter: boolean; ratio: number }
type State = { w: World; frame: number; props: { now: PetProps } }

const CELL = 8 // a column, in the world's pixels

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
    surface.every(16, () => {
      const now = Date.now()
      const dt = clamp((now - last) / 1000, 0.004, 0.05)
      last = now
      count += 1
      if (surface.isMotionReduced) return
      // Nobody looking: rest, and spare the battery.
      if (!surface.isWindowFocused && count % 6 !== 0) return
      step(made.w, dt)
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
  w.W = W
  w.H = H

  const out: RenderElement[] = []
  // y is up from the floor, so everything stands on the message box.
  paint(w, (_tag, _part, _z, x, y, wide, high, color) => {
    if (wide < 0.4 || high < 0.4 || x > W || x + wide < 0) return
    out.push(<Box position="absolute" left={x / CELL} top={(H - y - high) / row} width={wide / CELL} height={high / row} backgroundColor={color} />)
  })

  return <Box width="100%" height="100%" overflow="hidden">{out}</Box>
}

export default Pet
