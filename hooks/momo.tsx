import type { ClientModule } from 'claude-code'

import { live } from './pets/live'
import type { LiveProps, LiveState } from './pets/live'
import art from './pets/momo.mjs'

const Momo: ClientModule<LiveProps, LiveState> = (props, surface) => live(art, props, surface)
export default Momo
