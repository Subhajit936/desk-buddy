export type Buddy = { scene: string; isWinter: boolean; stamp: number }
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
    'desk-buddy': { buddy: Buddy; usage: Usage }
  }
}
