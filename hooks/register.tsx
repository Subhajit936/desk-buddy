import { atom, read, update } from 'claude-code'
import type { EngineInterface, Register, Timer } from 'claude-code'

import type { Buddy, Reel, Usage } from '../types'
import { isStale, shoot } from './film'
import type { Film } from './film'
import { meters, tone } from './meters'
import { ALT, SCENES } from './scenes'
import type { Scene } from './scenes'

const buddy = atom({ plugin: 'desk-buddy', key: 'buddy' } as const, { scene: 'idle', isWinter: false, stamp: 0 })

const NONE: Usage = { now: 0, limits: [], tokens: null, window: null, limitTokens: null, compactAt: null }
const reel = atom({ plugin: 'desk-buddy', key: 'reel' } as const, { act: null, actStamp: 0, turns: 0 })
const usage = atom({ plugin: 'desk-buddy', key: 'usage' } as const, NONE)

// The app's code cell: its line height over its character width.
const RATIO = 2.5
const ROWS = 4
// About one column of each app's own text, in pixels.
const COLUMN_PX = 9.2
const APP_COLUMN_PX = 7.6
// Long enough to read an action, short enough to keep up with the work.
const HOLD_MS = 1400
const PARTY_MS = 6000
const NAP_MS = 5 * 60 * 1000

const isScene = (word: string): word is Scene => (SCENES as readonly string[]).includes(word)

export const sceneFor = (tool: string): Scene | null => {
  const name = tool.toLowerCase()
  if (name.startsWith('mcp__ccd_')) return null
  if (name === 'askuserquestion' || name === 'exitplanmode') return 'ask'
  if (name === 'agent' || name === 'task' || name === 'workflow') return 'crew'
  if (/websearch|webfetch|browser|chrome|firecrawl|playwright/.test(name)) return 'surf'
  if (name === 'read' || name === 'skill') return 'read'
  if (name === 'grep' || name === 'glob' || name === 'toolsearch') return 'search'
  if (/^(edit|write|notebookedit)$/.test(name)) return 'write'
  if (/^(bash|powershell|monitor)$/.test(name) || name.startsWith('mcp__terminal')) return 'run'
  return name.startsWith('mcp__') ? 'juggle' : 'think'
}

let shownAt = 0
let isTurn = false
let wait: Timer | undefined
let rest: Timer | undefined

const put = async ($: EngineInterface, scene: Scene) => {
  shownAt = await $.clock.now()
  const month = new Date(shownAt).getMonth()
  const isWinter = month === 11 || month === 0
  await update($, buddy, (): Buddy => ({ scene, isWinter, stamp: shownAt }))
}

// The newest action wins, once the one on screen has had its moment.
const show = async ($: EngineInterface, scene: Scene, isNow = false) => {
  wait?.cancel()
  rest?.cancel()
  const left = isNow ? 0 : shownAt + HOLD_MS - (await $.clock.now())
  if (left <= 0) return put($, scene)
  wait = $.clock.after(left, () => void put($, scene))
}

const settle = ($: EngineInterface) => {
  rest?.cancel()
  rest = $.clock.after(PARTY_MS, () => {
    void put($, 'idle')
    rest = $.clock.after(NAP_MS, () => void put($, 'sleep'))
  })
}

// The status line's own figures. `size` also asks where compaction happens,
// estimated on this computer with no request sent.
const measure = async ($: EngineInterface, withSize: boolean) => {
  const now = await $.clock.now()
  const got = await $.session.usage(withSize ? { breakdown: 'summary' } : undefined)
  const size = got.context.breakdown
  await update($, usage, (old): Usage => ({
    now,
    limits: got.rateLimits.map(l => ({ kind: l.kind, percent: l.percentUsed, resetsAt: l.resetsAt === undefined ? null : Date.parse(l.resetsAt) })),
    tokens: got.context.tokens ?? null,
    window: got.context.window,
    limitTokens: size === undefined ? old.limitTokens : size.rawMaxTokens,
    compactAt: size === undefined ? old.compactAt : size.isAutoCompactEnabled ? (size.autoCompactThreshold ?? null) : null,
  }))
}

// One roll of film for each app that takes pictures, as their widths differ.
const films = new Map<string, Film>()
const turners = new Map<string, Timer>()

const ask = ($: EngineInterface, act: 'pet' | 'feed') => update($, reel, (old): Reel => ({ ...old, act, actStamp: old.actStamp + 1 }))

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.command.register({
      name: 'desk-buddy',
      description: `Preview one of the little Claude's actions: ${SCENES.join(', ')}`,
    })
    if (!isTurn) await show($, 'idle', true)
    measure($, true).catch(() => {})
    // Keeps "resets in" honest while nothing else is happening.
    $.clock.every(60_000, () => void measure($, false).catch(() => {}))
    return next(e)
  })

  on('session.measure', ($, e, next) => {
    measure($, false).catch(() => {})
    return next(e)
  })

  on('command.run', { command: 'desk-buddy' }, async ($, e) => {
    const word = e.args.trim().toLowerCase()
    if (!isScene(word)) return { text: `Try /desk-buddy with one of: ${SCENES.join(', ')}`, isTextDisplayOnly: true }
    await show($, word, true)
    if (!isTurn) settle($)
    return { text: ALT[word], isTextDisplayOnly: true }
  })

  on('turn.start', async ($, e, next) => {
    if (e.agentId === undefined) {
      isTurn = true
      await show($, 'think', true)
    }
    return next(e)
  })

  on('tool.call', async ($, e, next) => {
    const scene = e.agentId === undefined ? sceneFor(e.tool) : null
    if (scene === null) return next(e)
    // Not awaited: the character never holds up or fails a tool call.
    show($, scene).catch(() => {})
    const ran = await next(e)
    if (isTurn) show($, 'think').catch(() => {})
    return ran
  })

  on('turn.complete', async ($, e, next) => {
    if (e.agentId === undefined) {
      isTurn = false
      await show($, e.reason === 'answer' ? 'done' : e.reason === 'aborted' ? 'idle' : 'oops', true)
      settle($)
      measure($, true).catch(() => {})
    }
    return next(e)
  })

  on('ui.render', { component: 'AbovePrompt' }, async ($, e, next) => {
    // The terminal's cells are too coarse, and a survey owns the band while it is up.
    if (e.surface === 'terminal' || e.props.hasSurvey) return next(e)
    const { scene, isWinter, stamp } = await read($, buddy)
    const now = isScene(scene) ? scene : 'idle'
    // A browser tab on a cloud session calls itself the desktop, and cannot fetch
    // the live drawing: it gets clips as well.
    const isCloud = (await $.env.get('CLAUDE_CODE_REMOTE').catch(() => undefined)) === 'true'
    if (e.surface === 'desktop' && !isCloud) {
      const { Box, Client, Text } = $.ui.resolve(e)
      const list = meters(await read($, usage))
      // A narrow pane has room for the numbers alone.
      const isNarrow = e.props.bodyColumns < 84
      return (
        <Box mono width="100%" height={ROWS}>
          <Box width={list.length > 0 ? (isNarrow ? '80%' : '82%') : '100%'} height={ROWS}>
            <Client key="pet" module="./pet.tsx" width="100%" height={ROWS} props={{ scene: now, stamp, isWinter, ratio: RATIO }} />
            {list.map(m => (
              <Box position="absolute" top={0.15} right={0.5} display="none" hover={{ scope: `meter-${m.id}`, display: 'flex' }} flexDirection="column" paddingX={1.2} paddingY={0.3} backgroundColor="#33312E">
                {m.lines.map((line, i) => (
                  <Text size="caption" wrap="clip" tabular weight={i === 0 ? 'semibold' : 'regular'} color={i === 0 ? '#FFFFFF' : '#D8D4CC'}>{line}</Text>
                ))}
              </Box>
            ))}
          </Box>
          {list.length > 0 && (
            <Box width={isNarrow ? '20%' : '18%'} height={ROWS} paddingLeft={isNarrow ? 0.5 : 1.5} flexDirection="column" justifyContent="center" gap={0.25}>
              {list.map(m => (
                <Box key={`meter-${m.id}`} hover={{ scope: `meter-${m.id}` }} width="100%" alignItems="center" gap={0.75}>
                  <Box width={isNarrow ? 3.2 : 4} flexShrink={0}><Text size="caption" dimColor wrap="clip">{isNarrow && m.label === 'Week' ? 'Wk' : m.label}</Text></Box>
                  {!isNarrow && (
                    <Box flexGrow={1} height={0.25} backgroundColor="promptBorder">
                      <Box width={`${Math.round(Math.max(0, Math.min(100, m.percent ?? 0)))}%`} height={0.25} backgroundColor={tone(m.percent ?? 0)} />
                    </Box>
                  )}
                  <Box width={4.5} flexShrink={0} justifyContent="flex-end"><Text size="caption" tabular wrap="clip" color={m.percent !== null && m.percent >= 90 ? tone(m.percent) : undefined}>{m.percent === null ? '--' : `${Math.round(m.percent)}%`}</Text></Box>
                </Box>
              ))}
            </Box>
          )}
        </Box>
      )
    }
    const { Box, Button, Svg, Text } = $.ui.resolve(e)
    const list = meters(await read($, usage))
    const { act, actStamp } = await read($, reel)
    const columns = e.props.bodyColumns > 0 ? e.props.bodyColumns : 60
    // A slim side bar gets the figures under him, on a line of their own.
    const isSlim = columns < 46
    const isNarrow = columns < 64
    const part = isSlim ? 1 : isNarrow ? 0.74 : 0.8
    // In steps, so dragging the edge of the window does not start over at every pixel.
const isEditor = e.surface === 'vscode'
    const W = Math.max(200, Math.min(1100, isEditor ? Math.round((columns * part * COLUMN_PX) / 40) * 40 : Math.floor((columns * part * APP_COLUMN_PX) / 20) * 20))
    const at = await $.clock.now()
    const want = { scene: now, stamp, isWinter, W, now: at, act, actStamp }
    let film = films.get(e.surface) ?? null
    if (film === null || isStale(film, want)) {
      film = shoot(film, want)
      films.set(e.surface, film)
      turners.get(e.surface)?.cancel()
      turners.set(e.surface, $.clock.after(film.lastsMs, () => void update($, reel, (old): Reel => ({ ...old, turns: old.turns + 1 }))))
    }
    const label = (text: string) => (isNarrow && text === 'Week' ? 'Wk' : text)
    const figure = (percent: number | null) => <Text wrap="clip" color={percent !== null && percent >= 90 ? tone(percent) : undefined}>{percent === null ? '--' : `${Math.round(percent)}%`}</Text>
    // VS Code fits a picture to its room and plays it by itself. The others put a
    // moving one in a frame of its own, 300 pixels wide unless told otherwise.
    const stage = isEditor ? <Svg source={film.svg} alt={ALT[now]} /> : <Svg source={film.svg} alt={ALT[now]} isInteractive width={W} height={film.H} />
    const buttons = [
      <Button key="pet" label="Pet" plain dimColor onPress={async () => { await ask($, 'pet') }} />,
      <Button key="feed" label="Feed" plain dimColor onPress={async () => { await ask($, 'feed') }} />,
    ]
    if (isSlim)
      return (
        <Box width="100%" flexDirection="column" gap={0.3}>
          <Box width="100%">{stage}</Box>
          <Box width="100%" flexWrap="wrap" alignItems="center" columnGap={1.2} rowGap={0.2}>
            {list.map(m => <Box key={`meter-${m.id}`} flexWrap="nowrap" gap={0.5}><Text dimColor wrap="clip">{label(m.label)}</Text>{figure(m.percent)}</Box>)}
            {buttons}
          </Box>
        </Box>
      )
    return (
      <Box width="100%" flexDirection="row" flexWrap="nowrap" alignItems="flex-end">
        <Box width={`${Math.round(part * 100)}%`} flexShrink={0}>{stage}</Box>
        <Box flexGrow={1} flexDirection="column" paddingLeft={1.5} gap={0.2}>
          {list.map(m => (
            <Box key={`meter-${m.id}`} width="100%" flexWrap="nowrap" alignItems="center" gap={0.75}>
              <Box width={isNarrow ? 3.4 : 4.6} flexShrink={0}><Text dimColor wrap="clip">{label(m.label)}</Text></Box>
              {!isNarrow && (
                <Box flexGrow={1} height={0.25} backgroundColor="promptBorder">
                  <Box width={`${Math.round(Math.max(0, Math.min(100, m.percent ?? 0)))}%`} height={0.25} backgroundColor={tone(m.percent ?? 0)} />
                </Box>
              )}
              <Box width={4.6} flexShrink={0} justifyContent="flex-end">{figure(m.percent)}</Box>
            </Box>
          ))}
          <Box flexWrap="nowrap" gap={0.75}>{buttons}</Box>
        </Box>
      </Box>
    )
  })
}
