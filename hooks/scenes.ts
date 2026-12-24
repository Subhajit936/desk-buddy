// Every action of the little Claude, and what each says to a screen reader.
export const SCENES = [
  'idle', 'think', 'read', 'write', 'run', 'search', 'surf',
  'crew', 'juggle', 'ask', 'done', 'oops', 'sleep',
] as const
export type Scene = (typeof SCENES)[number]

export const ALT: Record<Scene, string> = {
  idle: 'Claude is hanging out', think: 'Claude is thinking', read: 'Claude is reading',
  write: 'Claude is typing', run: 'Claude is running a command', search: 'Claude is searching',
  surf: 'Claude is surfing the web', crew: 'Claude is working with helpers', juggle: 'Claude is juggling your apps',
  ask: 'Claude has a question for you', done: 'Claude is celebrating', oops: 'Claude hit a problem',
  sleep: 'Claude is asleep',
}
