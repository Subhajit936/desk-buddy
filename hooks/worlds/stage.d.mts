export type Look = { place: string; time: string; wx: string }
export type Px = (x: number, top: number, wide: number, high: number, color: string, tag: string) => void
export type Mood = { x: number; y: number; look: string; gaze: number; vx: number; stride: number; crouch: number; armL: number; armR: number; lean: number }
export type Him = { x: number; lift: number; raise: number; lean: number; drop: number; sx: number; sy: number; fit: number; isIdle: boolean; isAir: boolean; isSurf: boolean; isStiff?: boolean }
export type Stage = {
  sky(): void; land(away: boolean, isClip?: boolean): void; near(): void; behind(him: Him): void; carry(him: Him, part: 'mast' | 'hull'): void; wear(him: Him): void; weather(him: Him): void
  mood(): Mood; raise: number; floor: number; mark: number; isNight: boolean; isRiding: boolean
}
export const T: number
export const H: number
export const LONG: number
export const NIGHT: string
export const PLACES: Record<string, unknown>
export const stage: (px: Px, W: number, look: Look, t: number, x0?: number) => Stage
