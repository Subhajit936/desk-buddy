// A character's drawings: colours, part names, parts, frames and hold points.
export type Art = { id: string; c: string[]; n: string[]; p: [number, number, string][]; f: Record<string, number[][]>; h: Record<string, number[][]> }
export type Block = [x: number, y: number, w: number, h: number, color: string]
export type Swap = Record<string, null | { w: number; h: number; colours: (string | null)[]; dx?: number; dy?: number }>
export type Options = { swap?: Swap; swapKey?: string; flip?: boolean }
type Spot = { x: number; y: number }
export const CHARACTERS: Record<string, string>
export const MOVES: string[]
export const FPS: number
export const FRAMES: number
export const stillFrame: (ch: Art, move: string) => number
export const boxes: (ch: Art, move: string, frame: number, options?: Options) => Block[]
export const partGrid: (ch: Art, part: number) => number[]
export const holds: (ch: Art, move: string, frame: number, flip?: boolean) => { top: Spot; left: Spot; right: Spot; leftFoot: Spot; rightFoot: Spot }
