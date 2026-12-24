// The figures beside the little Claude, worked out from plain numbers.
import type { Usage } from '../types'

export type Meter = { id: string; label: string; percent: number | null; lines: string[] }

export const short = (n: number) =>
  n >= 999_500 ? `${(n / 1e6).toFixed(n % 1e6 < 5e4 ? 0 : 1)}M` : n >= 1000 ? `${Math.round(n / 1000)}k` : `${Math.round(n)}`

export const until = (ms: number) => {
  const m = Math.max(1, Math.round(ms / 60_000))
  const h = Math.floor(m / 60)
  return h >= 24 ? `${Math.floor(h / 24)}d ${h % 24}h` : h > 0 ? `${h}h ${m % 60}m` : `${m}m`
}

export const tone = (percent: number) => (percent >= 90 ? '#E5484D' : percent >= 70 ? '#E2A336' : '#D97757')

export const meters = (u: Usage): Meter[] => {
  const limit = (kind: string, label: string, title: string): Meter[] => {
    const one = u.limits.find(l => l.kind === kind)
    if (one === undefined)
      // An account without plan limits never reports one: show nothing for it.
      return u.tokens === null ? [{ id: kind, label, percent: null, lines: [title, 'Shows after the next reply'] }] : []
    const left = one.resetsAt === null ? null : one.resetsAt - u.now
    if (left !== null && left <= 0) return [{ id: kind, label, percent: null, lines: [title, 'Just reset', 'Updates with the next reply'] }]
    return [{
      id: kind, label, percent: one.percent,
      lines: [title, `${Math.round(one.percent)}% used, ${Math.max(0, 100 - Math.round(one.percent))}% left`, ...(left === null ? [] : [`Resets in ${until(left)}`])],
    }]
  }
  const size = u.limitTokens ?? u.window
  const context: Meter[] = size === null ? [] : [{
    id: 'context', label: 'Ctx', percent: u.tokens === null ? null : (u.tokens / size) * 100,
    lines: u.tokens === null
      ? ['Context', `Out of ${short(size)}`, 'Shows after the next reply']
      : ['Context', `${short(u.tokens)} of ${short(size)} used`,
         u.compactAt === null ? 'Auto-compact is off' : u.tokens >= u.compactAt ? 'Compacting soon' : `Compacts after ${short(u.compactAt - u.tokens)} more`],
  }]
  return [...limit('five_hour', '5h', '5-hour limit'), ...context, ...limit('seven_day', 'Week', 'Weekly limit')]
}
