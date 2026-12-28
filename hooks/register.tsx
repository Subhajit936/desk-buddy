import { atom, read, update } from 'claude-code'
import type { EngineInterface, Register, Timer } from 'claude-code'

import type { Buddy, Choice, Companion, Mend, Outlook, Reel, Usage } from '../types'
import { isStale, shoot } from './film'
import type { Film } from './film'
import { WELL, isHopeless, keyOf, waitFor } from './mend'
import { meters, tone } from './meters'
import { CLAUDE, findPet, petNames, shownPet, titleOf } from './pets/cast'
import disco from './pets/disco.mjs'
import kaku from './pets/kaku.mjs'
import momo from './pets/momo.mjs'
import type { Art } from './pets/player.mjs'
import { isCrewStale, shootPet } from './pets/reel'
import type { PetFilm } from './pets/reel'
import wizard from './pets/wizard.mjs'
import { ALT, SCENES } from './scenes'
import type { Scene } from './scenes'
import { FIRST, NAMES, TITLES, describe, isChoice, lookAt, readChoice, sample } from './when'

const buddy = atom({ plugin: 'desk-buddy', key: 'buddy' } as const, { scene: 'idle', isWinter: false, stamp: 0, helpers: 0 })
const outlook = atom({ plugin: 'desk-buddy', key: 'outlook' } as const, { everywhere: FIRST, here: null, old: null, isChoosing: false, trying: null })
const current = (o: Outlook): Choice => o.trying ?? o.here ?? o.everywhere

// Who is on show: in every chat, and in this one only. The little Claude unless told otherwise.
const companion = atom({ plugin: 'desk-buddy', key: 'companion' } as const, { id: CLAUDE, here: null })

// Whether the app has taken his drawings down, and how often they were made anew.
const mend = atom({ plugin: 'desk-buddy', key: 'mend' } as const, WELL)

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

// How many strips of scenery a window of so many columns needs side by side.
const stripsFor = (columns: number) => (columns < 80 ? 1 : columns < 170 ? 2 : columns < 250 ? 3 : 4)

// Every helper at work right now, by its own name. Workflow helpers are not on the
// app's list, but whatever a helper does carries its name.
const helping = new Map<string, number>()
const QUIET_MS = 10 * 60 * 1000 // a helper unheard of for so long has gone without a word
const count = async ($: EngineInterface, id: string | null, isBusy: boolean) => {
  const now = await $.clock.now()
  const before = helping.size
  if (id !== null && isBusy) helping.set(id, now)
  if (id !== null && !isBusy) helping.delete(id)
  for (const [other, heard] of helping) if (now - heard > QUIET_MS) helping.delete(other)
  if (helping.size !== before) await update($, buddy, (old): Buddy => ({ ...old, helpers: crewSize() }))
}
// At work there is always at least the one being sent off. A preview has no real number.
const crewSize = () => (isTurn ? Math.max(1, helping.size) : helping.size)

let shownAt = 0
let isTurn = false
let wait: Timer | undefined
let mending: Timer | undefined
let rest: Timer | undefined

const put = async ($: EngineInterface, scene: Scene) => {
  shownAt = await $.clock.now()
  const month = new Date(shownAt).getMonth()
  const isWinter = month === 11 || month === 0
  await update($, buddy, (): Buddy => ({ scene, isWinter, stamp: shownAt, helpers: crewSize() }))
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
const petFilms = new Map<string, PetFilm>()
const ARTS: Record<string, Art> = { momo, disco, kaku, wizard }
const turners = new Map<string, Timer>()

const ask = ($: EngineInterface, act: 'pet' | 'feed') => update($, reel, (old): Reel => ({ ...old, act, actStamp: old.actStamp + 1 }))

// The choice kept from before. Someone who never made one is asked, once.
const recall = async ($: EngineInterface) => {
  let isAsked = true
  const kept = await $.store.get('outlook').catch(() => { isAsked = false })
  if (isChoice(kept)) await update($, outlook, (old): Outlook => ({ ...old, everywhere: kept, isChoosing: false, trying: null }))
  else if (isAsked) await update($, outlook, (old): Outlook => ({ ...old, isChoosing: true }))
}
// Who was picked before. Nobody picked, or nobody known, is the little Claude.
const recallPet = async ($: EngineInterface) => {
  const kept = await $.store.get('pet')
  await update($, companion, (old): Companion => ({ id: typeof kept === 'string' ? kept : CLAUDE, here: old.here ?? null }))
}
// Answered in another window: no need to ask here as well.
const settled = async ($: EngineInterface) => {
  const { isChoosing, trying } = await read($, outlook)
  if (isChoosing && trying === null && isChoice(await $.store.get('outlook'))) await recall($)
}

const attempt = async ($: EngineInterface, place: string) => {
  const until = await $.clock.now()
  await update($, outlook, (old): Outlook => ({ ...old, trying: sample(place), old: { choice: current(old), until } }))
}
const choose = async ($: EngineInterface, place: string) => {
  const until = await $.clock.now()
  const choice: Choice = { ...FIRST, place }
  await update($, outlook, (old): Outlook => ({ everywhere: choice, here: null, old: { choice: current(old), until }, isChoosing: false, trying: null }))
  await $.store.set('outlook', choice)
  Promise.resolve($.ui.toast(`${place === 'mix' ? 'A new place every hour.' : `${TITLES[place]} it is.`} Change it any time: /desk-buddy choose`)).catch(() => {})
}

// The first-time question: a click on a place shows it at once, and nothing is
// kept until he is told to stay there or to keep changing.
const picker = ($: EngineInterface, { Box, Button, Text }: Pick<ReturnType<EngineInterface['ui']['resolve']>, 'Box' | 'Button' | 'Text'>, seen: Outlook) => {
  const place = seen.trying?.place ?? null
  return (
    <Box key="picker" width="100%" flexDirection="column" gap={0.4} paddingBottom={0.4}>
      <Text wrap="wrap">{place === null ? 'Where should I live? Click a place to try it.' : `${TITLES[place]}. Stay here, or keep changing through all nine?`}</Text>
      <Box width="100%" flexWrap="wrap" alignItems="center" columnGap={0.75} rowGap={0.3}>
        {NAMES.map(name => <Button key={`try-${name}`} label={name === place ? `\u2713 ${TITLES[name]}` : TITLES[name] ?? name} plain dimColor={name !== place} onPress={async () => { await attempt($, name) }} />)}
      </Box>
      <Box width="100%" flexWrap="wrap" alignItems="center" columnGap={0.75} rowGap={0.3}>
        {place !== null && <Button key="stay" label="Stay here" onPress={async () => { await choose($, place) }} />}
        <Button key="mix" label="Keep changing, a new place every hour" onPress={async () => { await choose($, 'mix') }} />
      </Box>
    </Box>
  )
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.command.register({
      name: 'desk-buddy',
      description: 'Choose where he lives (choose), set his place, time and weather (place beach, place mix, place off, time night, weather rain), choose who he is (pet momo, pet disco, pet kaku, pet oops, pet claude), or preview an action',
    })
    helping.clear()
    await recall($)
    await recallPet($).catch(() => {})
    if (!isTurn) await show($, 'idle', true)
    measure($, true).catch(() => {})
    // Keeps "resets in" honest while nothing else is happening.
    $.clock.every(60_000, () => {
      measure($, false).catch(() => {})
      count($, null, false).catch(() => {})
      settled($).catch(() => {})
    })
    return next(e)
  })

  on('session.measure', ($, e, next) => {
    measure($, false).catch(() => {})
    return next(e)
  })

  on('command.run', { command: 'desk-buddy' }, async ($, e) => {
    const word = e.args.trim().toLowerCase()
    const seen = await read($, outlook)
    const now = current(seen)
    if (word === 'pet' || word.startsWith('pet ')) {
      const said = word.slice(4).trim()
      const isHere = said === 'here' || said.endsWith(' here')
      const name = isHere ? said.slice(0, -4).trim() : said
      const id = findPet(name)
      if (id === null) {
        const who = shownPet(await read($, companion))
        const now = who === CLAUDE ? 'The little Claude is here now.' : `${titleOf(who)} is here now.`
        return { text: `${name === '' ? '' : `There is no "${name}". `}${now}\nPick one: /desk-buddy pet and a name: ${petNames()}.\nAdd "here" for this chat only.`, isTextDisplayOnly: true }
      }
      await update($, companion, (old): Companion => (isHere ? { ...old, here: id } : { id, here: null }))
      // Clips start afresh, so nobody replays what was asked of someone else.
      films.clear()
      petFilms.clear()
      const isKept = isHere || (await $.store.set('pet', id).then(() => true, () => false))
      const hello = id === CLAUDE ? 'The little Claude is back.' : `${titleOf(id)} is here. /desk-buddy pet claude brings the little Claude back.`
      return { text: `${hello}${isHere ? ' In this chat only.' : isKept ? '' : ' It could not be saved, so new chats will not know.'}`, isTextDisplayOnly: true }
    }
    if (word === 'choose') {
      await update($, outlook, (old): Outlook => ({ ...old, isChoosing: true, trying: null }))
      return { text: 'Click a place above the message box to try it.', isTextDisplayOnly: true }
    }
    const said = readChoice(word, now)
    if (said !== null) {
      if ('problem' in said) return { text: said.problem, isTextDisplayOnly: true }
      const { choice, isHere } = said
      const until = await $.clock.now()
      await update($, outlook, (old): Outlook => ({ everywhere: isHere ? old.everywhere : choice, here: isHere ? choice : null, old: { choice: now, until }, isChoosing: false, trying: null }))
      if (!isHere) await $.store.set('outlook', choice)
      return { text: `${describe(choice)}${isHere ? ' In this chat only.' : ''}`, isTextDisplayOnly: true }
    }
    if (!isScene(word)) return { text: `${describe(now)}\nPick by clicking: /desk-buddy choose.\nPlaces: /desk-buddy place meadow, beach, sea, open, mountains, desert, snowy, north, south, mix or off.\nTime: /desk-buddy time morning, day, evening, night, own or clock.\nWeather: /desk-buddy weather clear, rain, storm or auto.\nCharacter: /desk-buddy pet ${petNames().replaceAll(', ', ' or ')}.\nAdd "here" for this chat only. Actions: ${SCENES.join(', ')}.`, isTextDisplayOnly: true }
    await show($, word, true)
    if (!isTurn) settle($)
    return { text: ALT[word].replace('Claude', titleOf(shownPet(await read($, companion)))), isTextDisplayOnly: true }
  })

  on('turn.start', async ($, e, next) => {
    if (e.agentId === undefined) {
      isTurn = true
      await show($, 'think', true)
    } else count($, e.agentId, true).catch(() => {})
    return next(e)
  })

  on('tool.call', async ($, e, next) => {
    if (e.agentId !== undefined) count($, e.agentId, true).catch(() => {})
    const scene = e.agentId === undefined ? sceneFor(e.tool) : null
    if (scene === null) return next(e)
    // Not awaited: the character never holds up or fails a tool call.
    show($, scene).catch(() => {})
    const ran = await next(e)
    if (isTurn) show($, helping.size > 0 ? 'crew' : 'think').catch(() => {})
    return ran
  })

  on('turn.complete', async ($, e, next) => {
    if (e.agentId === undefined) {
      isTurn = false
      await show($, e.reason === 'answer' ? 'done' : e.reason === 'aborted' ? 'idle' : 'oops', true)
      settle($)
      measure($, true).catch(() => {})
    } else count($, e.agentId, false).catch(() => {})
    return next(e)
  })

  // The app took a drawing down, as it does when a busy computer keeps it waiting for
  // two seconds. All of them go together, so all are drawn anew after a moment.
  on('ui.fault', { component: 'AbovePrompt' }, async ($, e, next) => {
    // One that fails again and again makes room for the little Claude, in this chat.
    const name = e.element.split('~')[0] as string
    if (name in ARTS && isHopeless()) await update($, companion, (old): Companion => ({ ...old, here: CLAUDE }))
    if (mending === undefined) {
      mending = $.clock.after(waitFor(await $.clock.now()), () => {
        mending = undefined
        void update($, mend, (old): Mend => ({ round: old.round + 1, isDown: false }))
      })
      await update($, mend, (old): Mend => ({ ...old, isDown: true }))
    }
    return next(e)
  })

  on('ui.render', { component: 'AbovePrompt' }, async ($, e, next) => {
    // The terminal's cells are too coarse, and a survey owns the band while it is up.
    if (e.surface === 'terminal' || e.props.hasSurvey) return next(e)
    // A chat left open over an update still holds what the older version kept.
    const { scene, isWinter, stamp, helpers = 0 } = (await read($, buddy)) as Partial<Buddy> & Omit<Buddy, 'helpers'>
    const seen = await read($, outlook)
    const choice = current(seen)
    const now = isScene(scene) ? scene : 'idle'
    const who = shownPet(await read($, companion))
    const art = ARTS[who]
    const isPet = art !== undefined
    const alt = isPet ? ALT[now].replace('Claude', titleOf(who)) : ALT[now]
    // A browser tab on a cloud session calls itself the desktop, and cannot fetch
    // the live drawing: it gets clips as well.
    const isCloud = (await $.env.get('CLAUDE_CODE_REMOTE').catch(() => undefined)) === 'true'
    if (e.surface === 'desktop' && !isCloud) {
      const { Box, Button, Client, Text } = $.ui.resolve(e)
      const list = meters(await read($, usage))
      // A narrow pane has room for the numbers alone.
      const isNarrow = e.props.bodyColumns < 84
      const strips = stripsFor(e.props.bodyColumns)
      const { round, isDown } = await read($, mend)
      return (
        <Box width="100%" flexDirection="column">
          {seen.isChoosing && picker($, { Box, Button, Text }, seen)}
          <Box mono width="100%" height={ROWS}>
            <Box width={list.length > 0 ? (isNarrow ? '80%' : '82%') : '100%'} height={ROWS}>
              {!isDown && (choice.place !== 'off' || (seen.old !== null && seen.old.choice.place !== 'off')) && Array.from({ length: strips }, (_, strip) => (
                <Box key={`land-${strip}-${strips}`} position="absolute" top={0} left={0} width="100%" height={ROWS}>
                  <Client key={keyOf(`scenery-${strip}-${strips}`, round)} module="./scenery.tsx" width="100%" height={ROWS} props={{ strip, strips, choice, old: seen.old, isBusy: isPet || now !== 'idle', ratio: RATIO }} />
                </Box>
              ))}
              {isPet && !isDown && (choice.place !== 'off' || (seen.old !== null && seen.old.choice.place !== 'off')) && Array.from({ length: strips }, (_, strip) => (
                <Box key={`sky-${strip}-${strips}`} position="absolute" top={0} left={0} width="100%" height={ROWS}>
                  <Client key={keyOf(`weather-${strip}-${strips}`, round)} module="./weather.tsx" width="100%" height={ROWS} props={{ strip, strips, choice, old: seen.old, isBusy: true, ratio: RATIO }} />
                </Box>
              ))}
              {who === 'momo' && !isDown && <Client key={keyOf('momo', round)} module="./momo.tsx" width="100%" height={ROWS} props={{ scene: now, stamp, ratio: RATIO, helpers, choice, old: seen.old }} />}
              {who === 'disco' && !isDown && <Client key={keyOf('disco', round)} module="./disco.tsx" width="100%" height={ROWS} props={{ scene: now, stamp, ratio: RATIO, helpers, choice, old: seen.old }} />}
              {who === 'kaku' && !isDown && <Client key={keyOf('kaku', round)} module="./kaku.tsx" width="100%" height={ROWS} props={{ scene: now, stamp, ratio: RATIO, helpers, choice, old: seen.old }} />}
              {who === 'wizard' && !isDown && <Client key={keyOf('wizard', round)} module="./wizard.tsx" width="100%" height={ROWS} props={{ scene: now, stamp, ratio: RATIO, helpers, choice, old: seen.old }} />}
              {!isPet && !isDown && <Client key={keyOf('pet', round)} module="./pet.tsx" width="100%" height={ROWS} props={{ scene: now, stamp, isWinter, ratio: RATIO, helpers, choice, old: seen.old }} />}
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
    const want = { scene: now, stamp, isWinter, W, now: at, act, actStamp, look: lookAt(choice, at), helpers }
    const filmKey = isPet ? `${e.surface} ${who}` : e.surface
    let film: Film | null = (isPet ? petFilms : films).get(filmKey) ?? null
    if (film === null || isStale(film, want) || (isPet && isCrewStale(film as PetFilm, want))) {
      let pet: PetFilm | null = null
      // Should a character's clip ever fail, the little Claude steps in.
      if (isPet) try { pet = shootPet(film as PetFilm | null, want, art) } catch { film = null }
      if (pet !== null) petFilms.set(filmKey, (film = pet))
      else films.set(e.surface, (film = shoot(film, want)))
      turners.get(e.surface)?.cancel()
      turners.set(e.surface, $.clock.after(film.lastsMs, () => void update($, reel, (old): Reel => ({ ...old, turns: old.turns + 1 }))))
    }
    const label = (text: string) => (isNarrow && text === 'Week' ? 'Wk' : text)
    const figure = (percent: number | null) => <Text wrap="clip" color={percent !== null && percent >= 90 ? tone(percent) : undefined}>{percent === null ? '--' : `${Math.round(percent)}%`}</Text>
    // VS Code fits a picture to its room and plays it by itself. The others put a
    // moving one in a frame of its own, 300 pixels wide unless told otherwise.
    const stage = isEditor ? <Svg source={film.svg} alt={alt} /> : <Svg source={film.svg} alt={alt} isInteractive width={W} height={film.H} />
    const buttons = [
      <Button key="pet" label="Pet" plain dimColor onPress={async () => { await ask($, 'pet') }} />,
      <Button key="feed" label="Feed" plain dimColor onPress={async () => { await ask($, 'feed') }} />,
    ]
    if (isSlim)
      return (
        <Box width="100%" flexDirection="column" gap={0.3}>
          {seen.isChoosing && picker($, { Box, Button, Text }, seen)}
          <Box width="100%">{stage}</Box>
          <Box width="100%" flexWrap="wrap" alignItems="center" columnGap={1.2} rowGap={0.2}>
            {list.map(m => <Box key={`meter-${m.id}`} flexWrap="nowrap" gap={0.5}><Text dimColor wrap="clip">{label(m.label)}</Text>{figure(m.percent)}</Box>)}
            {buttons}
          </Box>
        </Box>
      )
    return (
      <Box width="100%" flexDirection="column">
        {seen.isChoosing && picker($, { Box, Button, Text }, seen)}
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
      </Box>
    )
  })
}
