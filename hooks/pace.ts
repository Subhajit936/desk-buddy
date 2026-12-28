// A busy computer calls the drawings late. The app takes down one that keeps it waiting
// for two seconds, so when the calls come late he draws less often, and leaves it room.
export type Pace = { last: number; late: number; drawn: number }
const EASY = 45 // milliseconds between calls that still count as keeping up, over what was asked for
const SLOWEST = 400

export const createPace = (now: number): Pace => ({ last: now, late: 0, drawn: 0 })
// Call at every tick, `ms` being how often that should be. Is it time for a new picture?
export const isDue = (p: Pace, now: number, ms: number): boolean => {
  const over = Math.min(2000, Math.max(0, now - p.last - ms))
  p.last = now
  // Quick to notice trouble, slow to trust that it has passed.
  p.late += (over - p.late) * (over > p.late ? 0.3 : 0.04)
  if (p.late > EASY && now - p.drawn < Math.min(SLOWEST, p.late * 3)) return false
  p.drawn = now
  return true
}
