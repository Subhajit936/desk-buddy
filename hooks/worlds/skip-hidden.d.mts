export type Block = [number, number, number, number, string]
export const skipHidden: (list: Block[], W: number, H?: number) => Block[]
