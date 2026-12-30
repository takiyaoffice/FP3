import { describe, expect, it } from 'vitest'
import { findQuestion, formulas, lessons, questions } from './content'
import { examFormats } from './content/exam'
import { weakLessons, weeklyAccuracy } from './lib/analysis'
import { applyMock, buildMock, gradeMock, mockFieldResults, passed, startMock } from './lib/mock'
import type { Answer } from './lib/quiz'
import { addDays, daysBetween } from './lib/date'
import { loadData, parseData, saveData } from './lib/persist'
import { lessonSchedule, makePlan, phases, setExamDate } from './lib/plan'
import { addStudySeconds, awardBadges, buildRecord, completeLesson, emptyData, recordAnswer, resumeLesson, toggleFavorite } from './lib/progress'

const T = '2026-12-30'
const day = (n: number) => addDays(T, n)
const fakeStorage = (init: Record<string, string> = {}): Storage => {
  const m = new Map(Object.entries(init))
  return {
    getItem: (k) => m.get(k) ?? null, setItem: (k, v) => void m.set(k, v), removeItem: (k) => void m.delete(k),
    clear: () => m.clear(), key: () => null, get length() { return m.size },
  }
}

describe('回答の記録と復習', () => {
  it('間違えると翌日に復習し、1・3・7日の間隔で正解すると卒業する', () => {
    let d = recordAnswer(emptyData(), 'g-tax-1', false, T)
    expect(d.questions['g-tax-1'].review).toEqual({ stage: 0, on: day(1) })
    d = recordAnswer(d, 'g-tax-1', true, day(1))
    expect(d.questions['g-tax-1'].review?.on).toBe(day(4))
    d = recordAnswer(d, 'g-tax-1', true, day(4))
    expect(d.questions['g-tax-1'].review?.on).toBe(day(11))
    d = recordAnswer(d, 'g-tax-1', true, day(11))
    expect(d.questions['g-tax-1'].review).toBeUndefined()
    expect(buildRecord(d, day(11)).wrongQuestions).toEqual([])
  })
  it('直後の解き直しでは復習が進まず、間違えると最初に戻る', () => {
    let d = recordAnswer(emptyData(), 'g-tax-1', false, T)
    d = recordAnswer(d, 'g-tax-1', true, T)
    expect(d.questions['g-tax-1'].review).toEqual({ stage: 0, on: day(1) })
    d = recordAnswer(recordAnswer(d, 'g-tax-1', true, day(1)), 'g-tax-1', false, day(4))
    expect(d.questions['g-tax-1'].review).toEqual({ stage: 0, on: day(5) })
  })
  it('進捗と分野別の成績に反映され、削除された問題は無視する', () => {
    let d = recordAnswer(emptyData(), 'g-tax-1', true, T)
    d = recordAnswer(recordAnswer(d, 'g-tax-1', false, T), 'removed', false, T)
    const r = buildRecord(d, T)
    expect(r.trackProgress.gakka.done).toBe(1)
    expect(r.fieldResults.tax).toEqual({ answered: 2, correct: 1 })
    expect(r.wrongQuestions).toHaveLength(1)
  })
  it('学習時間とお気に入り、バッジを記録する', () => {
    let d = addStudySeconds(emptyData(), 20, T)
    expect(buildRecord(d, T).days).toEqual([])
    d = addStudySeconds(d, 100, T)
    expect(buildRecord(d, T).days).toEqual([{ date: T, minutes: 2 }])
    expect(toggleFavorite(toggleFavorite(d, 'term', 'bond'), 'term', 'bond').favoriteTermIds).toEqual([])
    const won = awardBadges(recordAnswer(d, 'g-tax-1', true, T), T)
    expect(won.badges).toEqual({ first: T })
    expect(awardBadges(won, day(1))).toBe(won)
  })
})

describe('学習計画', () => {
  it('区切りが順番どおりで、どの期間でも試験日を超えない', () => {
    for (const n of [1, 2, 3, 7, 14, 46, 90, 200]) {
      const exam = day(n)
      const { learnEnd, finalStart } = phases(T, exam)
      expect(T <= learnEnd && learnEnd <= exam, `${n}日 learnEnd ${learnEnd}`).toBe(true)
      expect(finalStart <= exam).toBe(true)
      const s = lessonSchedule(setExamDate(emptyData(), exam, T), T)
      expect(s).toHaveLength(30)
      expect(s[0].date).toBe(T)
      expect(s.at(-1)!.date < exam, `${n}日 最後 ${s.at(-1)!.date}`).toBe(true)
    }
  })
  it('計画どおりに毎日こなすと、教材の期間内に全単元が終わる', () => {
    const exam = day(60)
    let d = setExamDate(emptyData(), exam, T)
    const { learnEnd } = phases(T, exam)
    for (let t = T; t <= learnEnd; t = addDays(t, 1)) {
      d = { ...d, plan: makePlan(d, t) }
      for (const i of d.plan!.items) if (i.kind === 'lesson') d = completeLesson(d, i.ids[0], t)
    }
    expect(Object.keys(d.lessons)).toHaveLength(30)
  })
  it('やり残した単元は、翌日に「前回の続き」として残る', () => {
    const d = setExamDate(emptyData(), day(60), T)
    const next = makePlan(d, day(1))
    expect(next.items[0]).toMatchObject({ kind: 'lesson', ids: d.plan!.items[0].ids, carried: true })
  })
  it('復習を最優先し、まだ学んでいない分野の問題は出さない', () => {
    let d = recordAnswer(completeLesson(emptyData(), lessons[0].id, T), 'g-life-3', false, T)
    d = { ...d, plan: makePlan(d, day(1)) }
    expect(d.plan!.items[0]).toEqual({ kind: 'review', ids: ['g-life-3'] })
    const quiz = d.plan!.items.find((i) => i.kind === 'quiz')!
    expect(quiz.ids.every((id) => findQuestion(id)!.fieldId === 'life')).toBe(true)
    const [review] = buildRecord(d, day(1)).todayMenu
    expect(review.done).toBe(false)
    expect(buildRecord(recordAnswer(d, 'g-life-3', true, day(1)), day(1)).todayMenu[0].done).toBe(true)
  })
  it('試験日が未設定・過去・当日でも計画を作れる', () => {
    expect(makePlan(emptyData(), T).items).toHaveLength(1)
    for (const exam of [day(-1), T]) {
      const d = { ...emptyData(), settings: { examDate: exam, planStart: day(-30), weeklyGoalMinutes: 180 } }
      expect(makePlan(d, T).items.length).toBeGreaterThan(0)
    }
  })
  it('全単元と全問題を終えても、演習が提案される', () => {
    let d = emptyData()
    for (const l of lessons) d = completeLesson(d, l.id, T)
    for (const q of questions) d = recordAnswer(d, q.id, true, T)
    expect(makePlan(d, day(1)).items).toMatchObject([{ kind: 'quiz' }])
    expect(resumeLesson(d)).toBeUndefined()
    expect(daysBetween(T, day(1))).toBe(1)
  })
})

describe('保存と復元', () => {
  const sample = recordAnswer(completeLesson(setExamDate(emptyData(), day(46), T), 'tax-filing', T), 'g-tax-1', false, T)
  it('書き出して読み込むと元に戻る', () => {
    expect(parseData(JSON.stringify(sample))).toEqual(sample)
    const s = fakeStorage()
    saveData(s, sample)
    expect(loadData(s, T)).toEqual(sample)
  })
  it('無関係なデータや壊れたデータは受け付けず、一部の不正な値は取り除く', () => {
    for (const bad of ['', '{', 'null', '[]', '{"version":2}', '{"version":1}']) expect(parseData(bad)).toBeNull()
    const odd = parseData(JSON.stringify({ ...sample, questions: { a: { answered: 'x' }, ...sample.questions }, favoriteTermIds: [1, 'bond'], plan: { date: T, items: [{}] } }))!
    expect(Object.keys(odd.questions)).toEqual(['g-tax-1'])
    expect(odd.favoriteTermIds).toEqual(['bond'])
    expect(odd.plan).toBeNull()
  })
  it('本体が壊れたら前回の控えから復元し、壊れた内容も残す', () => {
    const s = fakeStorage()
    saveData(s, sample)
    loadData(s, T)
    s.setItem('fp3.study', '{壊れた')
    expect(loadData(s, day(1))).toEqual(sample)
    expect(s.getItem('fp3.study.broken')).toBe('{壊れた')
  })
})

describe('模擬試験と分析', () => {
  const right = (id: string): Answer => { const q = findQuestion(id)!; return q.format === 'choice' ? q.answerIndex : q.format === 'truefalse' ? q.answer : String(q.answer) }
  it('本番と同じ問題数・構成で、全分野から重複なく出題する', () => {
    for (let n = 0; n < 20; n++)
      for (const track of ['gakka', 'jitsugi'] as const) {
        const qs = buildMock(track, []).map((id) => findQuestion(id)!)
        expect(new Set(qs.map((q) => q.id)).size).toBe(examFormats[track].questions)
        expect(qs.every((q) => q.track === track && q.format !== 'numeric')).toBe(true)
        expect(new Set(qs.map((q) => q.fieldId)).size).toBe(6)
        if (track === 'gakka') expect(qs.map((q) => q.format)).toEqual([...Array(30).fill('truefalse'), ...Array(30).fill('choice')])
      }
  })
  it('実技は、前回と同じ問題が続けて出ない', () => {
    const first = buildMock('jitsugi', [])
    expect(buildMock('jitsugi', first).filter((id) => first.includes(id))).toEqual([])
  })
  it('配点どおりに採点し、二重に記録しない。未回答は学習記録に入れない', () => {
    const s = startMock('jitsugi', emptyData(), 1000)
    s.answers = s.ids.map((id, i) => (i < 12 ? right(id) : i < 15 ? 99 : null))
    const r = gradeMock(s, 1000 + 1800_000, T)
    expect([r.score, r.seconds, passed(r)]).toEqual([60, 1800, true])
    expect(gradeMock(s, s.endsAt + 999_999, T).seconds).toBe(3600)
    const d = applyMock(emptyData(), r, T)
    expect(d.history).toHaveLength(15)
    expect(buildRecord(d, T).wrongQuestions).toHaveLength(3)
    expect(applyMock(d, r, T)).toBe(d)
    expect(parseData(JSON.stringify(d))).toEqual(d)
    expect(Object.values(mockFieldResults(r)).reduce((n, f) => n + f.answered, 0)).toBe(20)
    expect(awardBadges(d, T).badges.mock).toBe(T)
  })
  it('仕上げの期間に、学科と実技の模擬試験を交互にすすめる', () => {
    let d = setExamDate(emptyData(), day(30), T)
    const { finalStart } = phases(T, day(30))
    const mockOf = (t: string) => makePlan(d, t).items.find((i) => i.kind === 'mock')?.ids[0]
    expect(mockOf(T)).toBeUndefined()
    expect(mockOf(finalStart)).toBe('gakka')
    d = applyMock(d, gradeMock(startMock('gakka', d, 1), 2, finalStart), finalStart)
    expect(mockOf(addDays(finalStart, 1))).toBeUndefined()
    expect(mockOf(addDays(finalStart, 2))).toBe('jitsugi')
  })
  it('つまずいている単元と、週ごとの正答率を求める', () => {
    let d = emptyData()
    const l = lessons[0]
    for (const id of l.checkQuestionIds) d = recordAnswer(d, id, false, T)
    expect(weakLessons(d).map((w) => w.lesson.id)).toEqual([l.id])
    expect(weeklyAccuracy(d, T).at(-1)).toMatchObject({ answered: l.checkQuestionIds.length, rate: 0 })
    expect(weeklyAccuracy(d, T)[0].rate).toBeNull()
  })
  it('公式の練習問題が存在し、同じ分野になっている', () => {
    for (const f of formulas) for (const id of f.questionIds) expect(findQuestion(id)?.fieldId, `${f.id} ${id}`).toBe(f.fieldId)
  })
})
