// Every action of the little Claude, as self-contained animated SVG.
// Pixel art on a 4px grid. Stage 360 x 72, ground line at y 66.
export const SCENES = [
  'idle', 'think', 'read', 'write', 'run', 'search', 'surf',
  'crew', 'juggle', 'ask', 'done', 'oops', 'sleep',
] as const
export type Scene = (typeof SCENES)[number]

const CLAY = '#D97757'
const INK = '#2B1D18'
const GREY = '#8A8F98'

const r = (x: number, y: number, w: number, h: number, f: string, c = '') =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}"${c ? ` class="${c}"` : ''}/>`
const g = (x: number, y: number, body: string, c = '') =>
  `<g transform="translate(${x} ${y})">${c ? `<g class="${c}">${body}</g>` : body}</g>`
const late = (s: number, body: string) => `<g style="--d:${s}s">${body}</g>`

type Eyes = 'open' | 'up' | 'happy' | 'shut' | 'dizzy'
const eye = (x: number, kind: Eyes) => {
  if (kind === 'up') return r(x + 1, 6, 4, 8, INK)
  if (kind === 'shut') return r(x - 2, 14, 8, 2, INK)
  if (kind === 'happy') return r(x - 2, 12, 2, 4, INK) + r(x, 10, 4, 2, INK) + r(x + 4, 12, 2, 4, INK)
  if (kind === 'dizzy')
    return r(x - 2, 8, 2, 2, INK) + r(x + 4, 8, 2, 2, INK) + r(x, 10, 4, 4, INK) + r(x - 2, 14, 2, 2, INK) + r(x + 4, 14, 2, 2, INK)
  return r(x, 8, 4, 8, INK)
}

type Pose = { eyes?: Eyes; eyeClass?: string; left?: string; right?: string; walk?: boolean; hat?: boolean }
// 56 wide, 40 tall, feet at y 40.
const claude = (p: Pose = {}) => {
  const kind = p.eyes ?? 'open'
  const a = p.walk ? 'legA' : ''
  const b = p.walk ? 'legB' : ''
  return (
    r(12, 26, 4, 14, CLAY, a) + r(20, 26, 4, 14, CLAY, b) + r(32, 26, 4, 14, CLAY, a) + r(40, 26, 4, 14, CLAY, b) +
    r(0, 12, 12, 8, CLAY, p.left) + r(44, 12, 12, 8, CLAY, p.right) +
    r(8, 0, 40, 28, CLAY) +
    `<g class="${p.eyeClass ?? (kind === 'open' ? 'blink' : '')}">${eye(16, kind)}${eye(36, kind)}</g>` +
    (p.hat ? r(8, -4, 40, 6, '#E3E9EF') + r(14, -10, 30, 6, '#C8372D') + r(22, -14, 24, 4, '#C8372D') + r(44, -12, 6, 6, '#E3E9EF') : '')
  )
}

const ground = r(0, 66, 360, 2, GREY, 'floor')
const snow = [18, 52, 96, 131, 170, 204, 239, 268, 301, 338]
  .map((x, i) => late(-((i * 7) % 10) * 0.83 - (i % 3) * 0.3, r(x, -4, i % 3 ? 2 : 3, i % 3 ? 2 : 3, '#B9CBDD', 'flake')))
  .join('')
const snowman =
  r(4, 24, 28, 16, '#EEF3F8') + r(4, 36, 28, 4, '#C3D0DE') + r(8, 8, 20, 16, '#EEF3F8') + r(8, 21, 20, 3, '#C3D0DE') +
  r(12, 12, 3, 3, INK) + r(21, 12, 3, 3, INK) + r(16, 16, 9, 3, '#E8923C') + r(16, 28, 3, 3, INK) + r(16, 34, 3, 3, INK) +
  r(4, 5, 28, 3, '#4A4F57') + r(10, -6, 16, 11, '#4A4F57') + r(10, 1, 16, 3, '#C8372D')
const plant = r(8, 26, 20, 14, '#A65F45') + r(6, 24, 24, 4, '#BC7053') + `<g class="sway">${r(16, 6, 4, 18, '#4E9A5B')}${r(8, 8, 8, 6, '#5FB36E')}${r(20, 2, 8, 6, '#5FB36E')}</g>`

const mark = r(0, 0, 12, 3, '#F2C14E') + r(9, 3, 3, 6, '#F2C14E') + r(4, 9, 8, 3, '#F2C14E') + r(4, 12, 3, 3, '#F2C14E') + r(4, 18, 3, 3, '#F2C14E')
const zed = r(0, 0, 8, 2, GREY) + r(5, 2, 2, 2, GREY) + r(3, 4, 2, 2, GREY) + r(0, 6, 8, 2, GREY)
const star = r(2, 0, 2, 6, '#F2C14E') + r(0, 2, 6, 2, '#F2C14E')

const draw: Record<Scene, (winter: boolean) => string> = {
  idle: w =>
    (w ? snow : '') + ground + g(16, 26, w ? snowman : plant) + g(56, 26, claude({ right: 'hello' }), 'breathe'),
  think: () =>
    ground + g(16, 26, claude({ eyes: 'up' }), 'breathe') +
    r(76, 28, 4, 4, GREY) + r(82, 20, 6, 6, GREY) +
    g(92, 4, r(4, 0, 52, 24, GREY) + r(0, 4, 60, 16, GREY) + late(0, r(14, 9, 6, 6, '#FFF', 'pulse')) + late(0.25, r(27, 9, 6, 6, '#FFF', 'pulse')) + late(0.5, r(40, 9, 6, 6, '#FFF', 'pulse'))),
  read: () =>
    ground + g(16, 26, claude({ eyeClass: 'scan' }), 'breathe') +
    g(18, 46, r(0, 0, 52, 18, '#4C78C9') + r(3, -3, 22, 18, '#F6EFE2') + r(27, -3, 22, 18, '#F6EFE2') +
      r(6, 1, 14, 2, '#B8AE9C') + r(6, 6, 16, 2, '#B8AE9C') + r(6, 11, 10, 2, '#B8AE9C') + r(30, 1, 14, 2, '#B8AE9C') + r(30, 6, 12, 2, '#B8AE9C') +
      r(27, -3, 22, 18, '#FFF9EC', 'page')),
  write: () =>
    ground + g(16, 26, claude({ right: 'tapA', left: 'tapB' })) +
    g(66, 34, r(0, 28, 44, 4, '#6B717B') + r(36, 0, 6, 28, '#8D949F') + r(34, 2, 2, 24, '#7FD1AE')) +
    g(124, 8, [[0, 60, '#C98BDB'], [12, 88, '#6FA8E8'], [12, 52, '#7FD1AE'], [24, 72, '#F2C14E'], [0, 36, '#C98BDB']]
      .map(([x, w, c], i) => late(i * 0.45, r(x as number, i * 11, w as number, 5, c as string, 'type'))).join('')),
  run: () =>
    late(0, r(150, 34, 34, 2, GREY, 'wind')) + late(-0.3, r(190, 46, 24, 2, GREY, 'wind')) + late(-0.5, r(120, 24, 28, 2, GREY, 'wind')) +
    `<g class="belt">${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => r(i * 40, 66, 24, 2, GREY)).join('')}</g>` +
    late(0, r(42, 58, 6, 6, GREY, 'dust')) + late(-0.25, r(46, 60, 4, 4, GREY, 'dust')) +
    g(56, 26, claude({ walk: true, left: 'tapA', right: 'tapB' }), 'jog'),
  search: () =>
    ground +
    `<g class="pace"><g class="turn">${g(0, 26, claude({ walk: true }) + `<g class="sweep">${r(54, 16, 4, 14, '#7A5A46') + r(50, -4, 14, 4, GREY) + r(50, 14, 14, 4, GREY) + r(46, 0, 4, 14, GREY) + r(64, 0, 4, 14, GREY) + `<rect x="50" y="0" width="14" height="14" fill="#9CC9F0" opacity=".65"/>`}</g>`)}</g></g>`,
  surf: () =>
    g(70, 18, r(-6, 40, 72, 5, '#F2C14E') + r(60, 36, 10, 5, '#F2C14E') + claude({ left: 'up', right: 'up' }), 'ride') +
    `<g class="tide">${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(i => r(i * 40, 60, 40, 12, '#4C9BD6') + r(i * 40 + 6, 56, 20, 4, '#4C9BD6') + r(i * 40 + 10, 56, 10, 2, '#D6ECFA')).join('')}</g>`,
  crew: () =>
    ground + g(16, 26, claude({ right: 'hello2' }), 'breathe') +
    [0, 1, 2, 3].map(i => late(i * 0.14, g(92 + i * 42, 46, `<g class="hop"><g transform="scale(.5)">${claude({ walk: true })}</g></g>`))).join(''),
  juggle: () =>
    ground + g(30, 26, claude({ eyes: 'up', left: 'tapA', right: 'tapB' })) +
    g(28, 40, ['#6FA8E8', '#7FD1AE', '#F2C14E'].map((c, i) => late(-i * 0.4, r(0, 0, 8, 8, c, 'ball'))).join('')),
  ask: () =>
    ground + g(16, 26, claude({ right: 'hello2' }), 'nudge') +
    g(84, 14, r(18, 30, 4, 22, '#7A5A46') + r(0, 0, 40, 32, '#4A4F57') + g(14, 6, mark), 'sway'),
  done: w =>
    ground +
    [[8, '#6FA8E8'], [30, '#F2C14E'], [54, '#7FD1AE'], [84, '#C98BDB'], [104, '#E86F5A'], [126, '#6FA8E8'], [18, '#C98BDB'], [70, '#F2C14E'], [94, '#7FD1AE'], [116, '#F2C14E']]
      .map(([x, c], i) => late((i % 5) * 0.12, r(x as number, 0, 4, 4, c as string, i % 2 ? 'bitA' : 'bitB'))).join('') +
    g(40, 26, claude({ eyes: 'happy', left: 'up', right: 'up', hat: w }), 'cheer'),
  oops: () =>
    ground + g(24, 28, claude({ eyes: 'dizzy' }), 'wobble') +
    g(34, 14, [0, 1, 2].map(i => late(-i * 0.6, `<g class="orbit">${star}</g>`)).join('')),
  sleep: w =>
    (w ? snow : '') + ground +
    g(16, 38, r(8, 0, 40, 28, CLAY) + r(0, 20, 56, 8, CLAY) + eye(16, 'shut') + eye(36, 'shut') + (w ? r(8, -4, 40, 6, '#E3E9EF') + r(14, -10, 30, 6, '#C8372D') + r(44, -8, 6, 6, '#E3E9EF') : ''), 'doze') +
    [0, 1, 2].map(i => late(i * 1.1, g(76, 30, zed, 'zzz'))).join(''),
}

const CSS = `
rect,g{transform-box:fill-box}
.floor{opacity:.35}.belt{opacity:.45;animation:belt .5s linear infinite}
.breathe{animation:breathe 2s step-end infinite}.doze{transform-origin:50% 100%;animation:doze 3.6s ease-in-out infinite}
.blink{transform-origin:50% 50%;animation:blink 4.2s step-end infinite}
.hello{transform-origin:0 50%;animation:hello 7s step-end infinite}.hello2{transform-origin:0 50%;animation:hello2 .7s step-end infinite}
.up{transform:translateY(-8px)}
.tapA{animation:tap .32s step-end infinite}.tapB{animation:tap .32s step-end -.16s infinite}
.legA{animation:leg .3s step-end infinite}.legB{animation:leg .3s step-end -.15s infinite}
.scan{animation:scan 1.6s step-end infinite}.page{transform-origin:0 50%;animation:page 2.4s cubic-bezier(.77,0,.175,1) infinite}
.pulse{opacity:.35;animation:pulse 1.2s ease var(--d) infinite}
.type{transform-origin:0 50%;animation:type 3.4s steps(9) var(--d) infinite both}
.wind{opacity:.5;animation:wind .8s linear var(--d) infinite}.dust{animation:dust .5s linear var(--d) infinite}
.jog{animation:jog .3s step-end infinite}
.pace{animation:pace 8s linear infinite}.turn{transform-origin:28px 50%;transform-box:view-box;animation:turn 8s step-end infinite}
.sweep{animation:sweep 1s ease-in-out infinite alternate}
.ride{transform-origin:50% 100%;animation:ride 2.2s ease-in-out infinite}.tide{animation:belt 1.1s linear infinite}
.hop{animation:hop .7s cubic-bezier(.23,1,.32,1) var(--d) infinite alternate}
.ball{animation:ball 1.2s linear var(--d) infinite}
.nudge{animation:hop .45s cubic-bezier(.23,1,.32,1) infinite alternate}
.sway{transform-origin:50% 100%;animation:sway 1.6s ease-in-out infinite alternate}
.cheer{animation:cheer .55s cubic-bezier(.23,1,.32,1) 8 alternate}
.bitA,.bitB{opacity:0;animation:bit 1.5s linear var(--d) 3}.bitB{animation-duration:1.8s}
.wobble{transform-origin:50% 100%;animation:wobble 1.4s ease-in-out infinite alternate}
.orbit{animation:orbit 1.8s linear var(--d) infinite}
.zzz{opacity:0;animation:zzz 3.3s linear var(--d) infinite}
.flake{animation:flake 8.3s linear var(--d) infinite}
@keyframes breathe{50%{transform:translateY(2px)}}
@keyframes doze{50%{transform:scaleY(.93)}}
@keyframes blink{95%{transform:scaleY(.2)}98%{transform:none}}
@keyframes hello{80%{transform:translateY(-8px)}84%{transform:translateY(-12px)}88%{transform:translateY(-8px)}92%{transform:translateY(-12px)}96%{transform:none}}
@keyframes hello2{0%{transform:translateY(-8px)}50%{transform:translateY(-14px)}}
@keyframes tap{50%{transform:translateY(-4px)}}
@keyframes leg{50%{transform:translateY(-6px)}}
@keyframes scan{0%{transform:translate(-3px,3px)}33%{transform:translate(0,3px)}66%{transform:translate(3px,3px)}}
@keyframes page{0%,45%{transform:scaleX(1)}80%,100%{transform:scaleX(-1)}}
@keyframes pulse{40%{opacity:1}80%{opacity:.35}}
@keyframes type{0%{transform:scaleX(0)}25%,100%{transform:scaleX(1)}}
@keyframes wind{0%{transform:translateX(180px)}100%{transform:translateX(-190px)}}
@keyframes dust{0%{transform:none;opacity:.6}100%{transform:translate(-26px,-8px);opacity:0}}
@keyframes jog{50%{transform:translateY(-3px)}}
@keyframes belt{100%{transform:translateX(-40px)}}
@keyframes pace{0%,100%{transform:translateX(12px)}50%{transform:translateX(270px)}}
@keyframes turn{50%{transform:scaleX(-1)}}
@keyframes sweep{100%{transform:translate(3px,10px)}}
@keyframes ride{0%,100%{transform:rotate(-5deg)}50%{transform:translateY(-4px) rotate(5deg)}}
@keyframes hop{100%{transform:translateY(-10px)}}
@keyframes ball{0%{transform:none}12%{transform:translate(6px,-26px)}28%{transform:translate(26px,-38px)}44%{transform:translate(46px,-26px)}58%{transform:translate(52px,0)}79%{transform:translate(26px,9px)}100%{transform:none}}
@keyframes sway{0%{transform:rotate(-4deg)}100%{transform:rotate(4deg)}}
@keyframes cheer{100%{transform:translateY(-10px)}}
@keyframes bit{0%{transform:translateY(-6px);opacity:1}80%{opacity:1}100%{transform:translateY(64px) rotate(180deg);opacity:0}}
@keyframes wobble{0%{transform:rotate(-6deg)}100%{transform:rotate(6deg)}}
@keyframes orbit{0%,100%{transform:none}25%{transform:translate(15px,6px)}50%{transform:translate(32px,0)}75%{transform:translate(15px,-6px)}}
@keyframes zzz{0%{transform:none;opacity:0}15%{opacity:1}100%{transform:translate(26px,-28px);opacity:0}}
@keyframes flake{100%{transform:translate(-10px,72px)}}
@media (prefers-reduced-motion:reduce){rect,g{animation:none}.pulse{opacity:1}}
`.replace(/\n/g, '')

const cache = new Map<string, string>()

export const svg = (scene: Scene, winter: boolean): string => {
  const key = `${scene}${winter}`
  const had = cache.get(key)
  if (had !== undefined) return had
  const made =
    `<svg xmlns="http://www.w3.org/2000/svg" width="360" height="72" viewBox="0 0 360 72" shape-rendering="crispEdges">` +
    `<style>${CSS}</style>${draw[scene](winter)}</svg>`
  cache.set(key, made)
  return made
}

export const ALT: Record<Scene, string> = {
  idle: 'Claude is hanging out', think: 'Claude is thinking', read: 'Claude is reading',
  write: 'Claude is typing', run: 'Claude is running a command', search: 'Claude is searching',
  surf: 'Claude is surfing the web', crew: 'Claude is working with helpers', juggle: 'Claude is juggling your apps',
  ask: 'Claude has a question for you', done: 'Claude is celebrating', oops: 'Claude hit a problem',
  sleep: 'Claude is asleep',
}
