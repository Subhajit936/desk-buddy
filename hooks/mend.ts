// When the app has taken a drawing down, it comes back by itself: soon at first, then
// after longer and longer waits, so a drawing that cannot work does not keep trying.
import type { Mend } from '../types'

export const WELL: Mend = { round: 0, isDown: false }
const WAITS = [3_000, 10_000, 30_000, 120_000, 600_000]
const HEALED_MS = 15 * 60_000

let tries = 0
let lastAt = -Infinity
// One slow moment takes several drawings down together, and that counts as once.
export const waitFor = (now: number): number => {
  if (now - lastAt > HEALED_MS) tries = 0
  lastAt = now
  const wait = WAITS[Math.min(tries, WAITS.length - 1)] as number
  tries += 1
  return wait
}
// Still going down after several tries, shortly after one another.
export const isHopeless = () => tries >= 3
export const forget = () => { tries = 0; lastAt = -Infinity }
// A new name makes it a new drawing for the app, which never revives an old one.
export const keyOf = (name: string, round: number) => (round === 0 ? name : `${name}~${round}`)
