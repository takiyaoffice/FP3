/** 模擬試験の出題・採点。保存先や画面には依存しない。 */
import { fields, findQuestion, questions } from '../content'
import { examFormats } from '../content/exam'
import type { FieldId, Question, Track } from '../types/content'
import type { MockResult, StudyData } from '../types/learning'
import { recordAnswer } from './progress'
import { isCorrect, shuffle, type Answer } from './quiz'

const RESULT_LIMIT = 30

/** 受験中の状態。時刻で終わりを持つので、画面を閉じても残り時間は進む（本番と同じ） */
export interface MockSession {
  track: Track
  ids: string[]
  answers: (Answer | null)[]
  flags: boolean[]
  index: number
  startedAt: number
  endsAt: number
}

/** 分野が偏らないように、各分野から順番に1問ずつ選ぶ。avoid にある問題は後回しにする。 */
function pickEvenly(pool: Question[], count: number, avoid: Set<string>): Question[] {
  const queues = shuffle(fields.map((f) => f.id)).map((id) => {
    const own = shuffle(pool.filter((q) => q.fieldId === id))
    return [...own.filter((q) => !avoid.has(q.id)), ...own.filter((q) => avoid.has(q.id))]
  })
  const picked: Question[] = []
  // 前回出た問題は、まだ出ていない問題をすべての分野で使い切ってから出す
  for (const allowSeen of [false, true])
    for (let added = true; added && picked.length < count; ) {
      added = false
      for (const queue of queues) {
        if (picked.length >= count || queue.length === 0 || (!allowSeen && avoid.has(queue[0].id))) continue
        picked.push(queue.shift()!)
        added = true
      }
    }
  const order = fields.map((f) => f.id)
  return picked.sort((a, b) => order.indexOf(a.fieldId) - order.indexOf(b.fieldId))
}

/**
 * 本番と同じ問題数を選ぶ。学科は正誤30問・三択30問の順、実技は三択だけ
 * （数値入力の問題は、本番にない形式なので使わない）。
 */
export function buildMock(track: Track, previousIds: string[]): string[] {
  const avoid = new Set(previousIds)
  const { questions: count } = examFormats[track]
  const pool = (format: Question['format']) => questions.filter((q) => q.track === track && q.format === format)
  const picked =
    track === 'gakka'
      ? [...pickEvenly(pool('truefalse'), count / 2, avoid), ...pickEvenly(pool('choice'), count / 2, avoid)]
      : pickEvenly(pool('choice'), count, avoid)
  return picked.map((q) => q.id)
}

export function startMock(track: Track, data: StudyData, now: number): MockSession {
  const ids = buildMock(track, data.mockResults.find((r) => r.track === track)?.items.map((i) => i.id) ?? [])
  return {
    track, ids, index: 0, startedAt: now, endsAt: now + examFormats[track].minutes * 60_000,
    answers: ids.map(() => null), flags: ids.map(() => false),
  }
}

export function gradeMock(s: MockSession, now: number, today: string): MockResult {
  const items = s.ids.map((id, i) => {
    const q = findQuestion(id)
    const answer = s.answers[i]
    return { id, answer, correct: q !== undefined && answer !== null && isCorrect(q, answer) }
  })
  const { fullScore, questions: count } = examFormats[s.track]
  return {
    at: s.startedAt, date: today, track: s.track, items,
    score: items.filter((i) => i.correct).length * (fullScore / count),
    seconds: Math.round((Math.min(now, s.endsAt) - s.startedAt) / 1000),
  }
}

/** 結果を保存し、答えた問題を学習記録にも加える。未回答は成績には数えず、復習にも入れない。 */
export function applyMock(data: StudyData, result: MockResult, today: string): StudyData {
  if (data.mockResults.some((r) => r.at === result.at)) return data
  const next = result.items.reduce((d, i) => (i.answer === null ? d : recordAnswer(d, i.id, i.correct, today)), data)
  return { ...next, mockResults: [result, ...next.mockResults].slice(0, RESULT_LIMIT) }
}

export function mockFieldResults(result: MockResult) {
  const out = Object.fromEntries(fields.map((f) => [f.id, { answered: 0, correct: 0 }])) as Record<FieldId, { answered: number; correct: number }>
  for (const i of result.items) {
    const q = findQuestion(i.id)
    if (!q) continue
    out[q.fieldId].answered++
    if (i.correct) out[q.fieldId].correct++
  }
  return out
}

export const passed = (r: Pick<MockResult, 'track' | 'score'>) => r.score >= examFormats[r.track].passScore

const KEY = 'fp3.mock'
export function loadMock(): MockSession | null {
  try {
    const s = JSON.parse(window.localStorage.getItem(KEY) ?? 'null') as MockSession | null
    const ok = s && s.track in examFormats && Array.isArray(s.ids) && s.ids.every(findQuestion) && s.answers?.length === s.ids.length && s.flags?.length === s.ids.length && s.endsAt > 0
    return ok ? s : null
  } catch {
    return null
  }
}
export function saveMock(s: MockSession | null) {
  try {
    if (s) window.localStorage.setItem(KEY, JSON.stringify(s))
    else window.localStorage.removeItem(KEY)
  } catch {
    // 中断からの再開ができなくなるだけなので、試験は続ける
  }
}
