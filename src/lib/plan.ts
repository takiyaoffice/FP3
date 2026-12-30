/** 試験日から逆算した学習計画 */
import { findQuestion, lessons, questions } from '../content'
import type { Lesson, Track } from '../types/content'
import type { DayPlan, PlanItem, StudyData } from '../types/learning'
import { addDays, daysBetween } from './date'
import { isItemDone } from './progress'

export const MAX_LESSONS_PER_DAY = 5
const REVIEW_MAX = 15

/**
 * 計画の区切り。期間のうち、最初の約半分で教材を終え、問題演習を経て、
 * 最後の2割（最長14日）を仕上げにあてる。
 */
export function phases(start: string, exam: string) {
  const total = daysBetween(start, exam)
  const finalStart = addDays(exam, -Math.min(14, Math.floor(total * 0.2)))
  const learnEnd = addDays(start, Math.max(0, Math.ceil(daysBetween(start, finalStart) * 0.6) - 1))
  return { learnEnd, finalStart }
}

const activeExam = (data: StudyData, today: string) =>
  data.settings.examDate && data.settings.examDate >= today ? data.settings.examDate : null

/** 今日を含めて、教材にあてられる残り日数。予定の期間を過ぎたら、試験前日までに広げる */
function learningDaysLeft(data: StudyData, today: string): number | null {
  const exam = activeExam(data, today)
  if (!exam) return null
  const { learnEnd } = phases(data.settings.planStart ?? today, exam)
  return Math.max(1, today <= learnEnd ? daysBetween(today, learnEnd) + 1 : daysBetween(today, exam))
}

export function lessonsPerDay(data: StudyData, today: string): number {
  const remaining = lessons.filter((l) => !data.lessons[l.id]).length
  const days = learningDaysLeft(data, today)
  return days === null ? Math.min(1, remaining) : Math.ceil(remaining / days)
}

/** 残りの単元を日ごとに割り振った予定 */
export function lessonSchedule(data: StudyData, today: string): { date: string; lesson: Lesson }[] {
  const remaining = lessons.filter((l) => !data.lessons[l.id])
  const days = learningDaysLeft(data, today)
  if (days === null) return []
  return remaining.map((lesson, i) => ({ date: addDays(today, Math.floor((i * days) / Math.max(days, remaining.length))), lesson }))
}

function pickQuestions(data: StudyData, today: string): string[] {
  const learned = new Set(lessons.filter((l) => data.lessons[l.id]).map((l) => l.fieldId))
  const fresh = questions.filter((q) => (q.lessonId ? data.lessons[q.lessonId] : learned.has(q.fieldId)) && !data.questions[q.id]?.correct && !data.questions[q.id]?.review)
  const exam = activeExam(data, today)
  const days = exam ? Math.max(1, daysBetween(today, exam)) : 30
  if (fresh.length > 0) return fresh.slice(0, Math.min(20, Math.max(5, Math.ceil(fresh.length / days)))).map((q) => q.id)
  if (lessons.some((l) => !data.lessons[l.id])) return []
  // 一通り終えたあとは、正答率が低く、しばらく解いていない問題から
  const rate = (id: string) => { const s = data.questions[id]; return s ? s.correct / s.answered : 0 }
  return questions
    .filter((q) => !data.questions[q.id]?.review)
    .sort((a, b) => rate(a.id) - rate(b.id) || (data.questions[a.id]?.lastAt ?? '').localeCompare(data.questions[b.id]?.lastAt ?? ''))
    .slice(0, 10)
    .map((q) => q.id)
}

/** 仕上げの期間は、2日おきに学科と実技の模擬試験を交互にすすめる */
function pickMock(data: StudyData, today: string): Track | null {
  const exam = activeExam(data, today)
  if (!exam || exam === today || today < phases(data.settings.planStart ?? today, exam).finalStart) return null
  const last = data.mockResults[0]
  if (last && daysBetween(last.date, today) < 2) return null
  return last?.track === 'gakka' ? 'jitsugi' : 'gakka'
}

export function makePlan(data: StudyData, today: string): DayPlan {
  const due = Object.entries(data.questions)
    .filter(([id, s]) => s.review && s.review.on <= today && findQuestion(id))
    .sort(([, a], [, b]) => a.review!.on.localeCompare(b.review!.on))
    .slice(0, REVIEW_MAX)
    .map(([id]) => id)
  const unfinished = new Set(
    data.plan && data.plan.date < today
      ? data.plan.items.filter((i) => i.kind === 'lesson' && !isItemDone(i, data, data.plan!.date)).map((i) => i.ids[0])
      : [],
  )
  const count = Math.min(MAX_LESSONS_PER_DAY, lessonsPerDay(data, today))
  const next = lessons.filter((l) => !data.lessons[l.id]).slice(0, count)
  const quiz = pickQuestions(data, today)
  const mock = pickMock(data, today)
  const items: PlanItem[] = [
    ...(due.length > 0 ? [{ kind: 'review' as const, ids: due }] : []),
    ...next.map((l) => ({ kind: 'lesson' as const, ids: [l.id], ...(unfinished.has(l.id) && { carried: true }) })),
    ...(mock ? [{ kind: 'mock' as const, ids: [mock] }] : []),
    ...(quiz.length > 0 ? [{ kind: 'quiz' as const, ids: quiz }] : []),
  ]
  return { date: today, items }
}

export function setExamDate(data: StudyData, examDate: string | null, today: string): StudyData {
  const next = { ...data, settings: { ...data.settings, examDate, planStart: examDate ? today : null } }
  return { ...next, plan: makePlan(next, today) }
}
