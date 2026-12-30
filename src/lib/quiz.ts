import { fieldName, findField, findQuestion, questions, terms } from '../content'
import type { FieldId, JitsugiKind, Question, Term, Track } from '../types/content'

export type Answer = boolean | number | string

export interface QuizSet {
  title: string
  questions: Question[]
}

export function shuffle<T>(items: T[]): T[] {
  const a = [...items]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

/** 全角数字・カンマ・空白を取り除いて数値にする。数値でなければ null */
export function parseNumber(input: string): number | null {
  const s = input.normalize('NFKC').replace(/[,\s、]/g, '')
  return /^-?\d+(\.\d+)?$/.test(s) ? Number(s) : null
}

export function isCorrect(q: Question, answer: Answer): boolean {
  switch (q.format) {
    case 'truefalse':
      return answer === q.answer
    case 'choice':
      return answer === q.answerIndex
    case 'numeric':
      return parseNumber(String(answer)) === q.answer
  }
}

export function correctText(q: Question): string {
  switch (q.format) {
    case 'truefalse':
      return q.answer ? '○ 正しい' : '× 誤り'
    case 'choice':
      return q.choices[q.answerIndex].text
    case 'numeric':
      return `${q.answer.toLocaleString('ja-JP')}${q.unit}`
  }
}

export function answerText(q: Question, answer: Answer): string {
  if (q.format === 'truefalse') return answer ? '○ 正しい' : '× 誤り'
  if (q.format === 'choice') return q.choices[Number(answer)]?.text ?? ''
  return `${answer}${q.unit}`
}

export const jitsugiKindName: Record<JitsugiKind, string> = {
  calc: '計算問題',
  document: '資料読み取り',
  case: '実践形式',
}

export interface QuizParams {
  track?: Track
  format?: 'truefalse' | 'choice'
  kind?: JitsugiKind
  field?: FieldId
  /** 単元ごとの練習 */
  unit?: string
  random?: boolean
  /** 出題数の上限。まだ解いていない問題から、無作為に選ぶ */
  limit?: number
  ids?: string[]
  title?: string
  source?: 'terms'
  /** 理解度チェックの対象の単元。最後まで解くと完了になる */
  lesson?: string
}

export function quizUrl(p: QuizParams): string {
  const s = new URLSearchParams()
  for (const [k, v] of Object.entries(p)) if (v) s.set(k, Array.isArray(v) ? v.join(',') : v === true ? '1' : String(v))
  return `/quiz?${s}`
}

export function countQuestions(p: QuizParams): number {
  return filterQuestions(p).length
}

function filterQuestions(p: QuizParams): Question[] {
  if (p.ids) return p.ids.map(findQuestion).filter((q) => q !== undefined)
  return questions.filter(
    (q) =>
      (!p.track || q.track === p.track) &&
      (!p.unit || q.lessonId === p.unit) &&
      (!p.field || q.fieldId === p.field) &&
      (!p.format || q.format === p.format) &&
      (!p.kind || (q.track === 'jitsugi' && q.kind === p.kind)),
  )
}

export function buildQuiz(s: URLSearchParams, answeredCount: (id: string) => number = () => 0): QuizSet {
  const p: QuizParams = {
    track: (s.get('track') as Track) ?? undefined,
    format: (s.get('format') as QuizParams['format']) ?? undefined,
    kind: (s.get('kind') as JitsugiKind) ?? undefined,
    field: findField(s.get('field') ?? undefined)?.id,
    unit: s.get('unit') ?? undefined,
    random: s.has('random'),
    limit: Number(s.get('limit')) || undefined,
    ids: s.get('ids')?.split(','),
  }
  if (s.get('source') === 'terms') return { title: '用語クイズ', questions: termQuiz(terms) }
  const list = filterQuestions(p)
  const mixed = () => {
    const all = shuffle(list)
    return p.limit ? all.sort((a, b) => answeredCount(a.id) - answeredCount(b.id)) : all
  }
  const auto = [
    p.track === 'gakka' ? '学科' : p.track === 'jitsugi' ? '実技' : '',
    p.field ? fieldName(p.field) : p.kind ? jitsugiKindName[p.kind] : '演習',
  ]
  return { title: s.get('title') ?? auto.filter(Boolean).join(' '), questions: (p.random || p.limit ? mixed() : list).slice(0, p.limit) }
}

/** 用語集から「意味 → 用語」の三択を作る */
export function termQuiz(source: Term[], count = 10): Question[] {
  return shuffle(source)
    .slice(0, count)
    .map((term) => {
      const same = shuffle(source.filter((t) => t.fieldId === term.fieldId && t.id !== term.id)).slice(0, 2)
      const options = shuffle([term, ...same])
      return {
        id: `term-${term.id}`,
        track: 'gakka',
        fieldId: term.fieldId,
        format: 'choice',
        text: `次の説明にあてはまる用語はどれか。\n「${term.meaning}」`,
        choices: options.map((o) => ({ text: o.name, note: o.id === term.id ? undefined : o.meaning })),
        answerIndex: options.indexOf(term),
        explanation: term.examPoint,
        termIds: [term.id],
        updatedAt: '',
      }
    })
}
