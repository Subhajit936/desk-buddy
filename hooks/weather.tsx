import type { ClientModule, RenderElement } from 'claude-code'

import { clockOf } from './compose'
import { weatherIn } from './pets/place'
import type { SceneryProps } from './scenery'
import { createPace, isDue } from './pace'
import { viewAt } from './when'

const CELL = 8
const MOST = 96_000
const short = (n: number) => Math.round(n * 1000) / 1000

// The weather between the scenery and a character, in strips like the scenery.
const Weather: ClientModule<SceneryProps, { frame: number }> = (props, surface) => {
  const { Box } = surface.elements
  const row = CELL * props.ratio
  const W = Math.max(120, surface.columns * CELL)
  if (surface.state === undefined) {
    let count = 0
    const pace = createPace(Date.now())
    surface.every(32, () => {
      count += 1
      const isTime = isDue(pace, Date.now(), 32)
      if (surface.isMotionReduced ? count % 60 !== 0 : !surface.isWindowFocused && count % 10 !== 0) return
      if (isTime) surface.setState({ frame: count })
    })
    surface.setState({ frame: 0 })
  }
  const now = Date.now()
  const view = viewAt(props.choice, now, props.old)
  const edge = (i: number) => (i >= props.strips ? W : Math.round((W * i) / props.strips))
  const out: RenderElement[] = []
  let size = 0
  if (view !== null)
    for (const [x, y, wide, high, color] of weatherIn(view, now, W, surface.isMotionReduced ? 12 : clockOf(now), edge(props.strip), edge(props.strip + 1))) {
      const at = { left: short(x / CELL), top: short(y / row), width: short(wide / CELL), height: short(high / row) }
      size += 96 + `${at.left}${at.top}${at.width}${at.height}`.length + color.length
      if (size > MOST) break
      out.push(<Box position="absolute" {...at} backgroundColor={color} />)
    }
  return <Box width="100%" height="100%" overflow="hidden">{out}</Box>
}

export default Weather
