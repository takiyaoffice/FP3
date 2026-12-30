/** 学習記録から画面に出す数値を求める純粋関数。サンプルでも実データでも同じものを使う。 */
import type { FieldId } from '../types/content'
import type { LearningRecord } from '../types/learning'
import { addDays, weekOf } from './date'

export const WEAK_RATE = 60
const WEAK_MIN_ANSWERS = 10

export const percent = (part: number, whole: number) => (whole > 0 ? Math.round((part / whole) * 100) : 0)

export function streak(days: LearningRecord['days'], today: string): number {
  const studied = new Set(days.filter((d) => d.minutes > 0).map((d) => d.date))
  // 今日まだ学習していなくても、昨日までの連続は途切れていない
  let cursor = studied.has(today) ? today : addDays(today, -1)
  let count = 0
  while (studied.has(cursor)) {
    count++
    cursor = addDays(cursor, -1)
  }
  return count
}

export const totalMinutes = (days: LearningRecord['days']) => days.reduce((s, d) => s + d.minutes, 0)

export const studyDays = (days: LearningRecord['days']) => days.filter((d) => d.minutes > 0).length

export function weekMinutes(days: LearningRecord['days'], today: string): number {
  const week = new Set(weekOf(today))
  return totalMinutes(days.filter((d) => week.has(d.date)))
}

/** 1分野の成績。回答が少ないうちは苦手と判定しない。 */
export function fieldStat({ answered, correct }: { answered: number; correct: number }) {
  const rate = answered > 0 ? percent(correct, answered) : null
  return { answered, rate, weak: rate !== null && answered >= WEAK_MIN_ANSWERS && rate < WEAK_RATE }
}

export function weakFields(results: LearningRecord['fieldResults']): FieldId[] {
  return (Object.keys(results) as FieldId[])
    .filter((id) => fieldStat(results[id]).weak)
    .sort((a, b) => fieldStat(results[a]).rate! - fieldStat(results[b]).rate!)
}

export const dueReviews = (record: LearningRecord, today: string) =>
  record.wrongQuestions.filter((w) => w.reviewOn <= today)
