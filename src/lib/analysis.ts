/** 成績分析。学習記録から、伸びと弱点を求める純粋関数。 */
import { lessons, questionsOfLesson } from '../content'
import type { Lesson } from '../types/content'
import type { StudyData } from '../types/learning'
import { addDays, weekOf } from './date'
import { percent, WEAK_RATE } from './stats'

/** 直近の週ごとの正答率。古い週から並べる。回答がない週の rate は null */
export function weeklyAccuracy(data: StudyData, today: string, weeks = 6) {
  const monday = weekOf(today)[0]
  return Array.from({ length: weeks }, (_, i) => {
    const from = addDays(monday, (i - weeks + 1) * 7)
    const to = addDays(from, 6)
    const hits = data.history.filter((h) => h.date >= from && h.date <= to)
    return { from, answered: hits.length, rate: hits.length > 0 ? percent(hits.filter((h) => h.correct).length, hits.length) : null }
  })
}

/** つまずいている単元。単元の問題を3回以上解き、正答率が低いものから */
export function weakLessons(data: StudyData, max = 5): { lesson: Lesson; rate: number; answered: number }[] {
  return lessons
    .map((lesson) => {
      const states = questionsOfLesson(lesson.id).flatMap((q) => data.questions[q.id] ?? [])
      const answered = states.reduce((s, q) => s + q.answered, 0)
      return { lesson, answered, rate: percent(states.reduce((s, q) => s + q.correct, 0), answered) }
    })
    .filter((l) => l.answered >= 3 && l.rate < WEAK_RATE)
    .sort((a, b) => a.rate - b.rate)
    .slice(0, max)
}
