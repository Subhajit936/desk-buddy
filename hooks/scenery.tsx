import type { ClientModule, RenderElement } from 'claude-code'

import { scenery } from './compose'
import { createPace, isDue } from './pace'
import { viewAt } from './when'
import type { Choice } from './when'

export type SceneryProps = { strip: number; strips: number; choice: Choice; old: { choice: Choice; until: number } | null; isBusy: boolean; ratio: number }

const CELL = 8
const EVERY = 50 // scenery moves slowly: twenty times a second is plenty
const MOST = 96_000
const short = (n: number) => Math.round(n * 1000) / 1000

const Scenery: ClientModule<SceneryProps, { frame: number }> = (props, surface) => {
  const { Box } = surface.elements
  const row = CELL * props.ratio
  const W = Math.max(120, surface.columns * CELL)
  if (surface.state === undefined) {
    let count = 0
    const pace = createPace(Date.now())
    surface.every(EVERY, () => {
      count += 1
      const isTime = isDue(pace, Date.now(), EVERY)
      if (surface.isMotionReduced && count % 40 !== 0) return
      if (!surface.isWindowFocused && count % 10 !== 0) return
      if (isTime) surface.setState({ frame: count })
    })
    surface.setState({ frame: 0 })
  }
  const now = Date.now()
  const view = viewAt(props.choice, now, props.old)
  const edge = (i: number) => (i >= props.strips ? W : Math.round((W * i) / props.strips))
  const out: RenderElement[] = []
  let size = 0
  // With reduced motion the scene stands still, and only changes with the hour.
  if (view !== null)
    for (const [x, top, wide, high, color] of scenery(view, surface.isMotionReduced ? 12_000 : now, W, props.isBusy, edge(props.strip), edge(props.strip + 1))) {
      const at = { left: short(x / CELL), top: short(top / row), width: short(wide / CELL), height: short(high / row) }
      size += 96 + `${at.left}${at.top}${at.width}${at.height}`.length + color.length
      // A drawing past the app's limit is taken down whole. Better to lose a detail.
      if (size > MOST) break
      out.push(<Box position="absolute" {...at} backgroundColor={color} />)
    }
  return <Box width="100%" height="100%" overflow="hidden">{out}</Box>
}

export default Scenery
