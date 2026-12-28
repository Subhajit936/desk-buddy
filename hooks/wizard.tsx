// Everybody calls him Oops. His id is wizard, as oops is what an error is called.
import type { ClientModule } from 'claude-code'

import { live } from './pets/live'
import type { LiveProps, LiveState } from './pets/live'
import art from './pets/wizard.mjs'

const Wizard: ClientModule<LiveProps, LiveState> = (props, surface) => live(art, props, surface)
export default Wizard
