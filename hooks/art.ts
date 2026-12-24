// Pixel art as character maps, merged once into the fewest rectangles.
export type Rect = readonly [x: number, y: number, w: number, h: number, color: string]

const INK: Record<string, string> = {
  h: '#55564D', l: '#EAF3FC', s: '#BFD7F0', k: '#111111', o: '#F0885C',
  y: '#F2C14E', r: '#E5484D', g: '#46A758', b: '#5B8DEF', w: '#DDD6C6', d: '#8B8F98', t: '#8A6248', c: '#3A3D44', p: '#F27EA9', u: '#C68A4E',
}

const merge = (rows: readonly string[]): Rect[] => {
  const cells = rows.map(row => [...row])
  const out: Rect[] = []
  cells.forEach((row, y) => {
    for (let x = 0; x < row.length; x += 1) {
      const ch = row[x]
      if (ch === undefined || ch === '.') continue
      let w = 1
      while (row[x + w] === ch) w += 1
      let h = 1
      const fits = (line: string[] | undefined) => line !== undefined && Array.from({ length: w }, (_, i) => line[x + i] === ch).every(Boolean)
      while (fits(cells[y + h])) h += 1
      for (let j = 0; j < h; j += 1) for (let i = 0; i < w; i += 1) cells[y + j]![x + i] = '.'
      out.push([x, y, w, h, INK[ch] ?? '#FFFFFF'])
    }
  })
  return out
}

export const ART = {
  hat: merge(['...hhhh..', '...hhhh..', '...hhhh..', '...hhhh..', 'hhhhhhhhh']),
  snowman: merge([
    '...slllll....', '...slkllkl...', '...slllloooo.', '...sslllll...', '...ssssssl...',
    '..sslllkll...', '..ssllllll...', '..ssslklll...', '..sssslllss..', '.sssssssslll.',
    '.ssllllllll..', '.sllllllllll.', 'ssllllllllll.', 'sssllllllllll', 'sssssssssssss',
  ]),
  question: merge(['.yyy.', 'yy.yy', '...yy', '..yy.', '..y..', '.....', '..y..']),
  heart: merge(['pp.pp', 'ppppp', 'ppppp', '.ppp.', '..p..']),
  zed: merge(['dddd', '..d.', '.d..', 'dddd']),
  bulb: merge(['.yyy.', 'yyyyy', 'yyyyy', '.yyy.', '.ddd.', '..d..']),
  star: merge(['..y..', '.yyy.', 'yyyyy', '.yyy.', '..y..']),
  prompt: merge(['ccccccccccc', 'cgcccccccc' + 'c', 'ccgcccccccc', 'cgccgggcccc', 'ccccccccccc', 'ccccccccccc']),
  sheet: merge(['wwwww.', 'wddwww', 'wwwwww', 'wddddw', 'wwwwww', 'wdddww', 'wwwwww']),
  tick: merge(['....g', '...gg', 'g.gg.', 'ggg..', '.g...']),
  lens: merge(['.dddd.', 'dssssd', 'dslssd', 'dssssd', 'dssssd', '.dddd.', '..tt..', '..tt..', '..tt..']),
  book: merge(['bwwwwwbwwwwwb', 'bwddwwbwdddwb', 'bwwwwwbwwwwwb', 'bwdddwbwddwwb', 'bbbbbbbbbbbbb']),
  books: merge(['..rrrrrrrr...', '..rwwwwwwr...', 'gggggggggggg.', 'gwwwwwwwwwwg.', '.bbbbbbbbbbbb', '.bwwwwwwwwwwb']),
  cap: merge(['......w.', '..rrrr..', '.rrrrrr.', 'rrrrrrrr', 'wwwwwwww']),
  cookie: merge(['.uuuu.', 'uukuuu', 'uuuuku', 'ukuuuu', '.uuuu.']),
} as const
export type ArtName = keyof typeof ART
