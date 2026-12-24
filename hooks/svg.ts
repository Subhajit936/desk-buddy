// The few pieces of SVG that clips are made of.
export type Block = readonly [x: number, y: number, w: number, h: number, color: string]

export const num = (n: number, places = 10) => {
  const v = Math.round(n * places) / places
  const said = `${v}`
  return v > -1 && v < 1 && v !== 0 ? (v > 0 ? said.slice(1) : `-${said.slice(2)}`) : said
}

export const fillOf = (color: string) =>
  ` fill="${color.slice(0, 7)}"${color.length > 7 ? ` fill-opacity="${num(Number.parseInt(color.slice(7), 16) / 255, 100)}"` : ''}`

// Neighbours in the painting order that share a colour become one shape.
export const shape = (list: readonly Block[]) => {
  let out = ''
  let d = ''
  list.forEach(([x, y, w, h, color], i) => {
    d += `M${num(x)} ${num(y)}h${num(w)}v${num(h)}h${num(-w)}z`
    if (list[i + 1]?.[4] === color) return
    out += `<path d="${d}"${fillOf(color)}/>`
    d = ''
  })
  return out
}

// Keeps only the points a straight line between neighbours would miss.
export const bends = (v: readonly number[], slack: number): number[] => {
  const keep = [0, v.length - 1]
  const stack: [number, number][] = [[0, v.length - 1]]
  while (stack.length > 0) {
    const [a, b] = stack.pop() as [number, number]
    const from = v[a] as number
    const slope = ((v[b] as number) - from) / (b - a)
    let worst = slack
    let at = -1
    for (let i = a + 1; i < b; i += 1) {
      const off = Math.abs((v[i] as number) - from - slope * (i - a))
      if (off > worst) { worst = off; at = i }
    }
    if (at < 0) continue
    keep.push(at)
    stack.push([a, at], [at, b])
  }
  return [...new Set(keep)].sort((a, b) => a - b)
}

export const isFlat = (v: readonly number[], slack: number) => {
  let lo = Infinity
  let hi = -Infinity
  for (const n of v) { if (n < lo) lo = n; if (n > hi) hi = n }
  return hi - lo <= slack
}

// A movement over evenly spaced looks, as SMIL. Without a name it moves a group;
// `jumps` are the looks where the thing is suddenly elsewhere.
export const runOf = (channels: readonly (readonly number[])[], secs: number, jumps: readonly number[], slack: number, name = ''): string => {
  if (channels.every(c => isFlat(c, name === 'fill-opacity' ? 0.01 : 0.3))) return ''
  const n = (channels[0] as readonly number[]).length - 1
  const places = name === 'fill-opacity' ? 100 : 10
  const keys = new Set<number>()
  const cuts = [0, ...jumps, n + 1]
  for (let i = 0; i + 1 < cuts.length; i += 1) {
    const a = cuts[i] as number
    const b = (cuts[i + 1] as number) - 1
    for (const c of channels) for (const k of a === b ? [0] : bends(c.slice(a, b + 1), slack)) keys.add(a + k)
  }
  const values: string[] = []
  const times: string[] = []
  for (const k of [...keys].sort((a, b) => a - b)) {
    const put = (i: number, at: number) => { values.push(channels.map(c => num(c[i] as number, places)).join(' ')); times.push(at <= 0 ? '0' : at >= 1 ? '1' : num(at, 1000)) }
    if (jumps.includes(k)) put(k - 1, k / n - 0.0011)
    put(k, k / n)
  }
  if (values.length === 1) { values.push(values[0] as string); times.push('1') }
  const what = name === '' ? '<animateTransform attributeName="transform" type="translate"' : `<animate attributeName="${name}"`
  return `${what} dur="${num(secs)}s" fill="freeze" values="${values.join(';')}" keyTimes="${times.join(';')}"/>`
}
