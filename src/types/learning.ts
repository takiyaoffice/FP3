import type { Answer } from '../lib/quiz'
import type { FieldId, Track } from './content'

/**
 * 端末に保存するデータ。日付はすべて端末のローカル日付（YYYY-MM-DD）。
 * 形を変えるときは version を上げ、lib/persist.ts に移行処理を足す。
 */
export interface StudyData {
  version: 1
  settings: {
    examDate: string | null
    /** 試験日を設定した日。計画の区切りの基準にする */
    planStart: string | null
    weeklyGoalMinutes: number
  }
  days: Record<string, { seconds: number; answers: number }>
  questions: Record<string, QuestionState>
  /** 新しい順の回答履歴 */
  history: { date: string; questionId: string; correct: boolean; review: boolean }[]
  /** 単元ID → 完了日 */
  lessons: Record<string, string>
  lastLessonId: string | null
  favoriteQuestionIds: string[]
  favoriteTermIds: string[]
  plan: DayPlan | null
  /** 新しい順の模擬試験の結果 */
  mockResults: MockResult[]
  /** バッジID → 達成日 */
  badges: Record<string, string>
}

export interface QuestionState {
  answered: number
  correct: number
  lastAt: string
  /** 間違えた問題だけが持つ。所定の回数、日を空けて正解すると外れる */
  review?: { stage: number; on: string }
}

export interface PlanItem {
  kind: 'lesson' | 'quiz' | 'review' | 'mock'
  /** lesson は単元ID1つ、mock は試験の種類1つ、それ以外は問題IDの一覧 */
  ids: string[]
  /** 前回の計画でやり残したもの */
  carried?: boolean
}

export interface MockResult {
  /** 開始した時刻。結果を区別するIDを兼ねる */
  at: number
  date: string
  track: Track
  score: number
  seconds: number
  /** answer が null のものは未回答 */
  items: { id: string; answer: Answer | null; correct: boolean }[]
}

export interface DayPlan {
  date: string
  items: PlanItem[]
}

/** 保存データから計算した、画面表示用の学習記録 */
export interface LearningRecord {
  days: { date: string; minutes: number }[]
  fieldResults: Record<FieldId, { answered: number; correct: number }>
  trackProgress: Record<Track, { done: number; total: number }>
  todayMenu: MenuItem[]
  wrongQuestions: { questionId: string; reviewOn: string }[]
  dueQuestionIds: string[]
  reviewHistory: StudyData['history']
}

export interface MenuItem {
  id: string
  kind: PlanItem['kind']
  title: string
  detail: string
  to: string
  done: boolean
}
