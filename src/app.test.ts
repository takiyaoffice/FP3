import { describe, expect, it } from 'vitest'
import { fields, findLesson, findQuestion, findTerm, lessons, questions, questionsOfLesson, regulationKeysOf, terms } from './content'
import { addDays, daysBetween, weekOf } from './lib/date'
import { buildQuiz, countQuestions, isCorrect, parseNumber, quizUrl, termQuiz } from './lib/quiz'
import { fieldStat, streak, weekMinutes } from './lib/stats'
import { kanaRow, searchTerms } from './lib/terms'

const params = (url: string) => new URLSearchParams(url.split('?')[1])

describe('コンテンツの整合性', () => {
  it('IDが重複しない', () => {
    for (const list of [lessons, questions, terms]) expect(new Set(list.map((x) => x.id)).size).toBe(list.length)
  })
  it('参照先がすべて存在する', () => {
    for (const f of fields) for (const u of f.units) if (u.lessonId) expect(findLesson(u.lessonId)?.fieldId).toBe(f.id)
    for (const l of lessons) {
      l.termIds.forEach((id) => expect(findTerm(id), id).toBeDefined())
      l.relatedLessonIds.forEach((id) => expect(findLesson(id), id).toBeDefined())
      l.checkQuestionIds.forEach((id) => expect(findQuestion(id), id).toBeDefined())
    }
    for (const q of questions) q.termIds.forEach((id) => expect(findTerm(id), id).toBeDefined())
  })
  it('択一問題は、正解以外のすべての選択肢に解説がある', () => {
    for (const q of questions)
      if (q.format === 'choice') q.choices.forEach((c, i) => expect(Boolean(c.note), `${q.id}-${i}`).toBe(i !== q.answerIndex))
  })
  it('全30単元に教材があり、理解度チェックが同じ分野の問題になっている', () => {
    expect(fields.flatMap((f) => f.units).every((u) => u.lessonId)).toBe(true)
    expect(lessons).toHaveLength(30)
    for (const l of lessons) l.checkQuestionIds.forEach((id) => expect(findQuestion(id)!.fieldId, id).toBe(l.fieldId))
  })
  it('学科のすべての問題が、同じ分野の単元に対応している', () => {
    expect(questions.filter((q) => q.track === 'gakka' && !q.lessonId).map((q) => q.id)).toEqual([])
    for (const q of questions) if (q.lessonId) expect(findLesson(q.lessonId)?.fieldId, q.id).toBe(q.fieldId)
    for (const l of lessons) expect(questionsOfLesson(l.id).length, l.id).toBeGreaterThanOrEqual(10)
  })
  it('全部で500問あり、同じ問題文がない', () => {
    expect(questions).toHaveLength(500)
    const keys = questions.map((q) => q.text + JSON.stringify(q.material ?? ''))
    expect(keys.filter((k, i) => keys.indexOf(k) !== i)).toEqual([])
  })
  it('追加した計算問題が、制度の値から正しく計算されている', () => {
    const text = (id: string) => { const q = findQuestion(id)!; return q.format === 'choice' ? q.choices[q.answerIndex].text : '' }
    expect(['j-life-20', 'j-life-21', 'j-risk-13', 'j-risk-14', 'j-tax-9', 'j-tax-13', 'j-tax-14', 'j-tax-15', 'j-estate-18', 'j-estate-19', 'j-inherit-21'].map(text))
      .toEqual(['1,136,000円', '48,000円', '35万円', '600万円', '1,850万円', '28万円', '101万円', '14万円', '284.2万円', '300万円', '78万円'])
  })
  it('模擬試験1回分の問題数があり、正解の位置が偏っていない', () => {
    const tf = questions.filter((q) => q.format === 'truefalse')
    const gakka3 = questions.filter((q) => q.track === 'gakka' && q.format === 'choice')
    expect(tf.length).toBeGreaterThanOrEqual(30)
    expect(gakka3.length).toBeGreaterThanOrEqual(30)
    expect(questions.filter((q) => q.track === 'jitsugi').length).toBeGreaterThanOrEqual(20)
    const trueRate = tf.filter((q) => q.answer).length / tf.length
    expect(trueRate).toBeGreaterThan(0.35)
    expect(trueRate).toBeLessThan(0.65)
    const all3 = questions.filter((q) => q.format === 'choice')
    for (const i of [0, 1, 2]) expect(all3.filter((q) => q.answerIndex === i).length / all3.length, `位置${i}`).toBeGreaterThan(0.2)
  })
  it('択一問題の選択肢が重複しない', () => {
    for (const q of questions) if (q.format === 'choice') expect(new Set(q.choices.map((c) => c.text)).size, q.id).toBe(q.choices.length)
  })
  it('制度の値を変えても整合する計算例になっている', () => {
    const text = (id: string) => { const q = findQuestion(id)!; return q.format === 'choice' ? q.choices[q.answerIndex].text : '' }
    expect([text('g-tax-3'), text('j-tax-1'), text('j-estate-3'), text('j-inherit-3'), text('j-inherit-4'), text('j-life-6'), text('g-inherit-11')])
      .toEqual(['1,500万円', '20万円', '1,200万円', '4,600万円', '50万円', '24%', '1,500万円'])
    expect(['j-tax-3', 'j-tax-4', 'j-risk-4', 'j-asset-9', 'j-inherit-5', 'j-inherit-6'].map(text)).toEqual(['250万円', '25万円', '1,000万円', '360万円', '500万円', '1,200万円'])
  })
  it('制度データの埋め込みが残っていない', () => {
    expect(JSON.stringify([lessons, questions, terms])).not.toContain('{{')
    expect(regulationKeysOf('j-inherit-1')).toEqual(['inheritance.base', 'inheritance.perHeir'])
  })
  it('制度の金額が本文に直接書かれず、計算値が正しい', () => {
    const q = findQuestion('j-inherit-1')!
    expect(q.format === 'choice' && q.choices.map((c) => c.text)).toEqual(['4,200万円', '4,800万円', '5,400万円'])
  })
})

describe('問題演習', () => {
  it('数値入力は全角・カンマを受け付け、数値以外を拒否する', () => {
    expect(parseNumber('８，８０７，６００')).toBe(8807600)
    expect(parseNumber(' 3.5 ')).toBe(3.5)
    expect(parseNumber('')).toBeNull()
    expect(parseNumber('12円')).toBeNull()
  })
  it('正誤を判定する', () => {
    expect(isCorrect(findQuestion('g-risk-1')!, false)).toBe(true)
    expect(isCorrect(findQuestion('g-tax-2')!, 1)).toBe(false)
    expect(isCorrect(findQuestion('j-life-2')!, '8,807,600')).toBe(true)
  })
  it('URLの条件どおりに出題し、学科と実技が混ざらない', () => {
    expect(buildQuiz(params(quizUrl({ track: 'gakka' }))).questions.every((q) => q.track === 'gakka')).toBe(true)
    expect(buildQuiz(params(quizUrl({ ids: ['g-tax-2', 'g-life-1'] }))).questions.map((q) => q.id)).toEqual(['g-tax-2', 'g-life-1'])
    const limited = buildQuiz(params(quizUrl({ track: 'gakka', limit: 10 }))).questions
    expect(new Set(limited.map((q) => q.id)).size).toBe(10)
    const byField = fields.map((f) => countQuestions({ track: 'gakka', field: f.id }))
    expect(byField.reduce((a, b) => a + b)).toBe(countQuestions({ track: 'gakka' }))
  })
  it('出題数を絞るときは、まだ解いていない問題を優先する', () => {
    const pool = questions.filter((q) => q.lessonId === 'tax-filing')
    const answered = new Set(pool.slice(5).map((q) => q.id))
    const picked = buildQuiz(params(quizUrl({ unit: 'tax-filing', limit: 10 })), (id) => (answered.has(id) ? 1 : 0)).questions
    expect(picked).toHaveLength(10)
    expect(pool.slice(0, 5).every((q) => picked.includes(q))).toBe(true)
    expect(picked.every((q) => q.lessonId === 'tax-filing')).toBe(true)
  })
  it('用語クイズの正解が選択肢と一致する', () => {
    for (const q of termQuiz(terms, terms.length))
      if (q.format === 'choice') expect(q.choices[q.answerIndex].text).toBe(findTerm(q.termIds[0])!.name)
  })
})

describe('学習記録の集計', () => {
  const day = (date: string, minutes = 10) => ({ date, minutes })
  it('連続学習日数は、今日が未学習でも昨日までを数える', () => {
    const t = '2027-01-02'
    expect(streak([day(t), day('2027-01-01'), day('2026-12-31'), day('2026-12-29')], t)).toBe(3)
    expect(streak([day('2027-01-01'), day('2026-12-31')], t)).toBe(2)
    expect(streak([day('2026-12-31')], t)).toBe(0)
  })
  it('月曜始まりの週で集計する', () => {
    expect(weekOf('2026-12-30')[0]).toBe('2026-12-28')
    expect(weekMinutes([day('2026-12-27'), day('2026-12-28')], '2026-12-30')).toBe(10)
  })
  it('回答が少ない分野は苦手と判定しない', () => {
    expect(fieldStat({ answered: 5, correct: 0 }).weak).toBe(false)
    expect(fieldStat({ answered: 20, correct: 10 }).weak).toBe(true)
    expect(fieldStat({ answered: 0, correct: 0 }).rate).toBeNull()
  })
  it('日付計算が月と年をまたぐ', () => {
    expect(addDays('2026-12-31', 1)).toBe('2027-01-01')
    expect(daysBetween('2026-12-30', '2027-02-14')).toBe(46)
  })
})

describe('用語検索', () => {
  it('濁点つきの読みも正しい行に入る', () => {
    expect(kanaRow('がんり')).toBe('か')
    expect(kanaRow('ぴーいーあーる')).toBe('は')
    terms.forEach((t) => expect(kanaRow(t.reading), t.name).not.toBe('他'))
  })
  it('カタカナ・大文字小文字を区別しない', () => {
    expect(searchTerms(terms, 'ケンペイ').map((t) => t.id)).toContain('coverage')
    expect(searchTerms(terms, 'per').map((t) => t.id)).toContain('per')
  })
})
