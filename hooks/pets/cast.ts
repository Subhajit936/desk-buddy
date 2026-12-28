// Who can stand above the message box, besides the little Claude.
import { CHARACTERS } from './player.mjs'

export const CLAUDE = 'claude'
// The characters that are built. A name saved by a newer version may not be among them.
export const CAST: readonly string[] = ['momo', 'disco', 'kaku', 'wizard']
export const isCast = (id: unknown): id is string => typeof id === 'string' && CAST.includes(id)
export const titleOf = (id: string) => (isCast(id) ? (CHARACTERS[id] ?? id) : 'Claude')

// What was typed, as an id: either the id or the name people see. Null when there is no such one.
export const findPet = (word: string): string | null => {
  if (word === CLAUDE || word === 'little claude') return CLAUDE
  return CAST.find(id => id === word || titleOf(id).toLowerCase() === word) ?? null
}
// Anything unknown is the little Claude.
export const shownPet = (kept: { id?: unknown; here?: unknown }): string => {
  const id = kept.here ?? kept.id
  return isCast(id) ? id : CLAUDE
}
export const petNames = () => ['claude', ...CAST.map(id => titleOf(id).toLowerCase())].join(', ')
