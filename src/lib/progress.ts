/** 学習記録の更新と集計。保存先や画面には依存しない純粋関数だけを置く。 */
import { examFormats } from '../content/exam'
import { fields, findLesson, findQuestion, lessons, questions } from '../content'
import type { FieldId, Track } from '../types/content'
import type { LearningRecord, MenuItem, PlanItem, StudyData } from '../types/learning'
import { addDays } from './date'
import { quizUrl } from './quiz'
import { streak } from './stats'

/** 復習の間隔（日）。間違えると1日後、正解するたびに次の間隔へ進み、最後まで正解すると卒業 */
export const REVIEW_INTERVALS = [1, 3, 7]
const HISTORY_LIMIT = 1000

export const emptyData = (): StudyData => ({
  version: 1,
  settings: { examDate: null, planStart: null, weeklyGoalMinutes: 180 },
  days: {},
  questions: {},
  history: [],
  lessons: {},
  lastLessonId: null,
  favoriteQuestionIds: [],
  favoriteTermIds: [],
  plan: null,
  mockResults: [],
  badges: {},
})

export function recordAnswer(data: StudyData, questionId: string, correct: boolean, today: string): StudyData {
  const prev = data.questions[questionId]
  const day = data.days[today] ?? { seconds: 0, answers: 0 }
  let review = prev?.review
  if (!correct) review = { stage: 0, on: addDays(today, REVIEW_INTERVALS[0]) }
  else if (review && review.on <= today) {
    // 復習日より前の正解では進めない（直後の解き直しは、覚えたことにならないため）
    const stage = review.stage + 1
    review = stage < REVIEW_INTERVALS.length ? { stage, on: addDays(today, REVIEW_INTERVALS[stage]) } : undefined
  }
  return {
    ...data,
    days: { ...data.days, [today]: { ...day, answers: day.answers + 1 } },
    questions: {
      ...data.questions,
      [questionId]: {
        answered: (prev?.answered ?? 0) + 1,
        correct: (prev?.correct ?? 0) + (correct ? 1 : 0),
        lastAt: today,
        ...(review && { review }),
      },
    },
    history: [{ date: today, questionId, correct, review: Boolean(prev?.review) }, ...data.history].slice(0, HISTORY_LIMIT),
  }
}

export function addStudySeconds(data: StudyData, seconds: number, today: string): StudyData {
  const day = data.days[today] ?? { seconds: 0, answers: 0 }
  return { ...data, days: { ...data.days, [today]: { ...day, seconds: day.seconds + seconds } } }
}

export const completeLesson = (data: StudyData, lessonId: string, today: string): StudyData =>
  data.lessons[lessonId] ? data : { ...data, lessons: { ...data.lessons, [lessonId]: today } }

export function toggleFavorite(data: StudyData, kind: 'question' | 'term', id: string): StudyData {
  const key = kind === 'question' ? 'favoriteQuestionIds' : 'favoriteTermIds'
  const list = data[key]
  return { ...data, [key]: list.includes(id) ? list.filter((x) => x !== id) : [id, ...list] }
}

/** 30秒以上の学習か1問以上の回答があれば「学習した日」とし、最低1分と数える */
export const studyDaysOf = (days: StudyData['days']) =>
  Object.entries(days)
    .filter(([, d]) => d.answers > 0 || d.seconds >= 30)
    .map(([date, d]) => ({ date, minutes: Math.max(1, Math.round(d.seconds / 60)) }))

export function isItemDone(item: PlanItem, data: StudyData, planDate: string): boolean {
  if (item.kind === 'lesson') return Boolean(data.lessons[item.ids[0]])
  if (item.kind === 'mock') return data.mockResults.some((r) => r.date === planDate && r.track === item.ids[0])
  return item.ids.every((id) => (data.questions[id]?.lastAt ?? '') >= planDate)
}

function toMenuItem(item: PlanItem, data: StudyData, planDate: string): MenuItem | null {
  const done = isItemDone(item, data, planDate)
  const id = `${item.kind}-${item.ids[0]}`
  const suffix = item.carried && !done ? '・前回の続き' : ''
  if (item.kind === 'lesson') {
    const lesson = findLesson(item.ids[0])
    if (!lesson) return null
    return { id, kind: 'lesson', done, title: lesson.title, detail: `教材・約${lesson.minutes}分${suffix}`, to: `/learn/${lesson.fieldId}/${lesson.id}` }
  }
  if (item.kind === 'mock') {
    const exam = examFormats[item.ids[0] as Track]
    return exam ? { id, kind: 'mock', done, title: `${exam.name}模擬試験`, detail: `${exam.questions}問・${exam.minutes}分`, to: '/practice/mock' } : null
  }
  // 途中まで解いてあれば、残りだけを出題する。終わっていれば全部を解き直せる
  const left = item.ids.filter((q) => (data.questions[q]?.lastAt ?? '') < planDate)
  const title = item.kind === 'review' ? '間違えた問題の復習' : '問題演習'
  return {
    id, kind: item.kind, done, title,
    detail: left.length > 0 && left.length < item.ids.length ? `残り${left.length}問` : `${item.ids.length}問`,
    to: quizUrl({ ids: done ? item.ids : left, title }),
  }
}

export function buildRecord(data: StudyData, today: string): LearningRecord {
  const fieldResults = Object.fromEntries(fields.map((f) => [f.id, { answered: 0, correct: 0 }])) as LearningRecord['fieldResults']
  const progress = (track: Track) => {
    const all = questions.filter((q) => q.track === track)
    return { done: all.filter((q) => (data.questions[q.id]?.correct ?? 0) > 0).length, total: all.length }
  }
  const wrong: LearningRecord['wrongQuestions'] = []
  for (const [id, s] of Object.entries(data.questions)) {
    const q = findQuestion(id)
    if (!q) continue // 教材の更新で削除された問題
    fieldResults[q.fieldId].answered += s.answered
    fieldResults[q.fieldId].correct += s.correct
    if (s.review) wrong.push({ questionId: id, reviewOn: s.review.on })
  }
  wrong.sort((a, b) => a.reviewOn.localeCompare(b.reviewOn))
  return {
    days: studyDaysOf(data.days),
    fieldResults,
    trackProgress: { gakka: progress('gakka'), jitsugi: progress('jitsugi') },
    todayMenu: data.plan?.date === today ? data.plan.items.map((i) => toMenuItem(i, data, today)).filter((m) => m !== null) : [],
    wrongQuestions: wrong,
    dueQuestionIds: wrong.filter((w) => w.reviewOn <= today).map((w) => w.questionId),
    reviewHistory: data.history.filter((h) => h.review && findQuestion(h.questionId)),
  }
}

/** 続きから学ぶ単元。開きかけの単元、なければ次の未完了の単元 */
export function resumeLesson(data: StudyData) {
  const last = findLesson(data.lastLessonId)
  return last && !data.lessons[last.id] ? last : lessons.find((l) => !data.lessons[l.id])
}

export const lessonsDoneIn = (data: StudyData, fieldId: FieldId) =>
  lessons.filter((l) => l.fieldId === fieldId && data.lessons[l.id]).length

export const badgeList: { id: string; title: string; condition: string; earned: (d: StudyData, today: string) => boolean }[] = [
  { id: 'first', title: 'はじめの一歩', condition: '最初の問題に回答', earned: (d) => d.history.length > 0 },
  { id: 'streak3', title: '3日連続', condition: '3日続けて学習', earned: (d, t) => streak(studyDaysOf(d.days), t) >= 3 },
  { id: 'streak7', title: '7日連続', condition: '7日続けて学習', earned: (d, t) => streak(studyDaysOf(d.days), t) >= 7 },
  { id: 'answers100', title: '100問', condition: '合計100問に回答', earned: (d) => Object.values(d.questions).reduce((s, q) => s + q.answered, 0) >= 100 },
  { id: 'mock', title: '模試で合格点', condition: '模擬試験で合格基準に到達', earned: (d) => d.mockResults.some((r) => r.score >= examFormats[r.track].passScore) },
  { id: 'field', title: '分野を修了', condition: '1つの分野の全単元を完了', earned: (d) => fields.some((f) => f.units.every((u) => u.lessonId && d.lessons[u.lessonId])) },
  { id: 'all', title: '全単元を修了', condition: '30単元をすべて完了', earned: (d) => lessons.every((l) => d.lessons[l.id]) },
]

/** 新しく条件を満たしたバッジに日付を付ける。一度得たバッジは失われない。 */
export function awardBadges(data: StudyData, today: string): StudyData {
  const won = badgeList.filter((b) => !data.badges[b.id] && b.earned(data, today))
  return won.length === 0 ? data : { ...data, badges: { ...data.badges, ...Object.fromEntries(won.map((b) => [b.id, today])) } }
}
