export type Buddy = { scene: string; isWinter: boolean; stamp: number; helpers: number }
// Which place, hour and weather to show: for every chat, for this one only, and what it was just before.
export type Choice = { place: string; time: string; weather: string }
export type Outlook = { everywhere: Choice; here: Choice | null; old: { choice: Choice; until: number } | null; isChoosing: boolean; trying: Choice | null }
// Who is on show above the message box: in every chat, and in this one only.
export type Companion = { id: string; here: string | null }
// What a button last asked of him, and how many clips have run out.
export type Reel = { act: 'pet' | 'feed' | null; actStamp: number; turns: number }
// How often the drawings were made anew after the app took them down, and whether they are down now.
export type Mend = { round: number; isDown: boolean }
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
    'desk-buddy': { buddy: Buddy; usage: Usage; reel: Reel; outlook: Outlook; companion: Companion; mend: Mend }
  }
}
