import type { Term } from '../types/content'

const ROWS: [string, string][] = [
  ['あ', 'あいうえお'],
  ['か', 'かきくけこ'],
  ['さ', 'さしすせそ'],
  ['た', 'たちつてと'],
  ['な', 'なにぬねの'],
  ['は', 'はひふへほ'],
  ['ま', 'まみむめも'],
  ['や', 'やゆよ'],
  ['ら', 'らりるれろ'],
  ['わ', 'わをん'],
]

/** 読みの先頭から五十音の行を求める。濁点・半濁点は外して判定する。 */
export function kanaRow(reading: string): string {
  const head = reading.normalize('NFD')[0]
  return ROWS.find(([, chars]) => chars.includes(head))?.[0] ?? '他'
}

export const kanaRows = ROWS.map(([row]) => row)

const toHiragana = (s: string) =>
  s.normalize('NFKC').toLowerCase().replace(/[ァ-ヶ]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0x60))

export function searchTerms(terms: Term[], query: string): Term[] {
  const q = toHiragana(query.trim())
  if (!q) return terms
  return terms.filter((t) => [t.name, t.reading, t.meaning].some((s) => toHiragana(s).includes(q)))
}

export const byReading = (a: Term, b: Term) => a.reading.localeCompare(b.reading, 'ja')
