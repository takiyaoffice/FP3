import type { FieldId, Track } from './content'

/** ユーザーの学習記録。日付はすべて端末のローカル日付（YYYY-MM-DD）。 */
export interface LearningRecord {
  examDate: string | null
  weeklyGoalMinutes: number
  days: { date: string; minutes: number }[]
  fieldResults: Record<FieldId, { answered: number; correct: number }>
  trackProgress: Record<Track, { done: number; total: number }>
  completedLessonIds: string[]
  lastLessonId: string | null
  todayMenu: MenuItem[]
  wrongQuestions: { questionId: string; lastWrongAt: string; reviewOn: string }[]
  favoriteQuestionIds: string[]
  favoriteTermIds: string[]
  reviewHistory: { date: string; questionId: string; correct: boolean }[]
  mockResults: { date: string; track: Track; score: number }[]
  badges: { id: string; title: string; condition: string; earnedAt: string | null }[]
}

export interface MenuItem {
  id: string
  kind: 'lesson' | 'quiz' | 'review'
  title: string
  detail: string
  minutes: number
  to: string
  done: boolean
}
