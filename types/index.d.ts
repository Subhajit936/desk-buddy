export type Buddy = { scene: string; isWinter: boolean; stamp: number }
// What a button last asked of him, and how many clips have run out.
export type Reel = { act: 'pet' | 'feed' | null; actStamp: number; turns: number }
export type Usage = {
  now: number
  limits: { kind: string; percent: number; resetsAt: number | null }[]
  tokens: number | null
  window: number | null
  limitTokens: number | null
  compactAt: number | null
}

declare module 'claude-code' {
  interface PluginState {
    'desk-buddy': { buddy: Buddy; usage: Usage; reel: Reel }
  }
}
