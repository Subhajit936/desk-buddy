// Which place, hour and weather it is. Worked out from the clock alone, so every
// window shows the same scene and nothing has to be kept running for it.
import type { Choice } from '../types'
import type { Look } from './worlds/stage.mjs'

export const NAMES = ['meadow', 'beach', 'sea', 'open', 'mountains', 'desert', 'snowy', 'north', 'south'] as const
export const TITLES: Record<string, string> = {
  meadow: 'Meadow', beach: 'Beach', sea: 'Under the sea', open: 'Open sea', mountains: 'Mountains',
  desert: 'Desert', snowy: 'Snowy mountains', north: 'North Pole', south: 'South Pole',
}
export const TIMES = ['morning', 'day', 'evening', 'night'] as const
export const WEATHERS = ['clear', 'rain', 'storm'] as const

// place: a name, 'mix' or 'off'. time: a time of day, 'own' or 'clock'. weather: one of them, or 'auto'.
export type { Choice }
export type View = { look: Look; was: Look | null; since: number }
export const FIRST: Choice = { place: 'mix', time: 'own', weather: 'auto' }

const MINUTE = 60_000
const PART = 15 * MINUTE // one time of day, so an hour is a whole one
const STAY = 60 * MINUTE // one place when it keeps changing: all nine take nine hours
const SPELL = 5 * MINUTE // one kind of weather
export const SWEEP = 900 // how long one scene takes to sweep over the last

const chance = (n: number) => {
  const v = Math.sin(n * 91.7 + 11.3) * 43758.5453
  return v - Math.floor(v)
}
const at = <T,>(list: readonly T[], i: number): T => list[((i % list.length) + list.length) % list.length] as T

// All nine in turn, in an order that changes with every round.
const round = (n: number): string[] => {
  const left: string[] = [...NAMES]
  const out: string[] = []
  for (let i = 0; left.length > 0; i += 1) out.push(...left.splice(Math.floor(chance(n * 31 + i) * left.length), 1))
  return out
}
const mixed = (n: number): string => {
  const turn = Math.floor(n / NAMES.length)
  const list = round(turn)
  // Never the same place twice running, where two rounds meet.
  if (list[0] === at(round(turn - 1), -1)) list.push(list.shift() as string)
  return at(list, n)
}

const hourly = (ms: number) => {
  const hour = new Date(ms).getHours()
  return hour >= 5 && hour < 9 ? 'morning' : hour >= 9 && hour < 17 ? 'day' : hour >= 17 && hour < 20 ? 'evening' : 'night'
}

export const lookAt = (choice: Choice, ms: number): Look | null => {
  if (choice.place === 'off') return null
  const place = choice.place === 'mix' ? mixed(Math.floor(ms / STAY)) : choice.place
  let time = choice.time === 'own' ? at(TIMES, Math.floor(ms / PART)) : choice.time === 'clock' ? hourly(ms) : choice.time
  const luck = chance(Math.floor(ms / SPELL) % 100_000)
  const isDry = time === 'morning' || time === 'evening'
  let wx = choice.weather === 'auto' ? (isDry || luck < 0.62 ? 'clear' : luck < 0.86 ? 'rain' : 'storm') : choice.weather
  // Rain and storms are drawn for the day and the night only. What was asked for by name wins.
  if (wx !== 'clear' && isDry) {
    if (choice.time === 'own' || choice.time === 'clock') time = time === 'morning' ? 'day' : 'night'
    else wx = 'clear'
  }
  return { place, time, wx }
}

const isSame = (a: Look | null, b: Look | null) => a?.place === b?.place && a?.time === b?.time && a?.wx === b?.wx

// What to show now, and for a moment after a change what it sweeps over.
export const viewAt = (choice: Choice, ms: number, old: { choice: Choice; until: number } | null): View | null => {
  const look = lookAt(choice, ms)
  if (look === null) return null
  if (old !== null && ms - old.until < SWEEP && ms >= old.until) {
    const was = lookAt(old.choice, old.until)
    return { look, was: isSame(was, look) ? look : was, since: old.until }
  }
  const edge = Math.floor(ms / SPELL) * SPELL
  if (ms - edge < SWEEP) {
    const was = lookAt(choice, edge - 1)
    if (!isSame(was, look)) return { look, was, since: edge }
  }
  return { look, was: look, since: 0 }
}

// Where the edge of the new scene stands, from the left. Past W it is over.
export const sweepAt = (view: View, ms: number, W: number) => {
  const u = Math.max(0, Math.min(1, (ms - view.since) / SWEEP))
  return u >= 1 ? W : Math.round(W * (u < 0.5 ? 8 * u ** 4 : 1 - 8 * (1 - u) ** 4))
}

const WORDS: Record<string, string> = {
  'under the sea': 'sea', underwater: 'sea', 'open sea': 'open', ocean: 'open', boat: 'open', mountain: 'mountains', 'snowy mountains': 'snowy', snow: 'snowy',
  'north pole': 'north', 'south pole': 'south', 'mix it up': 'mix', none: 'off',
}
const KINDS = {
  place: [...NAMES, 'mix', 'off'],
  time: [...TIMES, 'own', 'clock'],
  weather: [...WEATHERS, 'auto'],
} as const

// Reads "place north pole time night weather clear here". Gives back what to change, or what is wrong.
export const readChoice = (text: string, now: Choice): { choice: Choice; isHere: boolean } | { problem: string } | null => {
  const words = text.trim().toLowerCase().split(/\s+/)
  if (!(words[0] !== undefined && words[0] in KINDS)) return null
  const isHere = words.length > 1 && words.at(-1) === 'here'
  if (isHere) words.pop()
  const choice = { ...now }
  while (words.length > 0) {
    const kind = words.shift() as keyof typeof KINDS
    const said: string[] = []
    while (words.length > 0 && !((words[0] as string) in KINDS)) said.push(words.shift() as string)
    const asked = said.join(' ')
    const found = WORDS[asked] ?? asked
    if (!(KINDS[kind] as readonly string[]).includes(found)) return { problem: `${asked === '' ? `Which ${kind}?` : `There is no ${kind} called "${asked}".`} Choose one of: ${KINDS[kind].join(', ')}.` }
    choice[kind] = found
  }
  return { choice, isHere }
}
export const isChoice = (v: unknown): v is Choice => {
  const c = v as Partial<Choice> | null | undefined
  return typeof c === 'object' && c !== null && (['place', 'time', 'weather'] as const).every(k => (KINDS[k] as readonly string[]).includes(String(c[k])))
}
// How a place looks at its best, for trying it out.
export const sample = (place: string): Choice =>
  place === 'mix' ? FIRST : { place, time: place === 'north' ? 'night' : 'day', weather: 'clear' }
export const describe = (c: Choice): string => {
  if (c.place === 'off') return 'No scenery: just him.'
  const where = c.place === 'mix' ? 'All nine places in turn, an hour each' : TITLES[c.place]
  const when = c.time === 'own' ? 'its own day' : c.time === 'clock' ? 'your own clock' : c.time
  return `${where}, ${when}, ${c.weather === 'auto' ? 'changing weather' : c.weather === 'clear' ? 'dry' : c.weather}.`
}
