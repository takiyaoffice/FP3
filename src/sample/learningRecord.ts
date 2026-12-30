/**
 * 【サンプルデータ】画面確認用の架空の学習記録。
 * 本番の記録機能（STEP 3）ができたら、useLearningRecord の参照先を差し替えて、このファイルは削除する。
 * コンテンツ（src/content）とは混ぜないこと。
 */
import { countQuestions, quizUrl } from '../lib/quiz'
import { addDays } from '../lib/date'
import type { LearningRecord } from '../types/learning'

export function createSampleRecord(today: string): LearningRecord {
  const ago = (n: number) => addDays(today, -n)
  // 何日前に何分学習したか
  const log: [number, number][] = [
    [0, 12], [1, 35], [2, 20], [3, 45], [4, 25], [5, 30], [6, 15], [8, 40], [9, 25], [10, 20], [12, 50],
    [13, 30], [15, 20], [16, 35], [17, 10], [19, 45], [20, 25], [22, 30], [23, 15], [26, 40], [27, 20], [29, 30],
  ]
  const wrong: [string, number, number][] = [
    ['g-tax-2', 1, 0],
    ['g-estate-2', 3, 0],
    ['j-inherit-1', 4, 1],
    ['g-asset-1', 2, -1],
    ['j-life-2', 0, -3],
  ]
  const wrongQuestions = wrong.map(([questionId, at, due]) => ({ questionId, lastWrongAt: ago(at), reviewOn: ago(due) }))
  const due = wrongQuestions.filter((w) => w.reviewOn <= today).map((w) => w.questionId)
  return {
    examDate: addDays(today, 46),
    weeklyGoalMinutes: 180,
    days: log.map(([n, minutes]) => ({ date: ago(n), minutes })),
    fieldResults: {
      life: { answered: 42, correct: 34 },
      risk: { answered: 36, correct: 27 },
      asset: { answered: 30, correct: 20 },
      tax: { answered: 28, correct: 14 },
      estate: { answered: 18, correct: 10 },
      inherit: { answered: 8, correct: 6 },
    },
    trackProgress: { gakka: { done: 38, total: countQuestions({ track: 'gakka' }) }, jitsugi: { done: 7, total: countQuestions({ track: 'jitsugi' }) } },
    completedLessonIds: ['life-coefficients', 'risk-insurance-types'],
    lastLessonId: 'asset-bond-price',
    todayMenu: [
      { id: 'm1', kind: 'lesson', title: '生命保険の3つの基本型', detail: '教材', minutes: 7, done: true, to: '/learn/risk/risk-insurance-types' },
      { id: 'm2', kind: 'review', title: '間違えた問題の復習', detail: `${due.length}問`, minutes: 5, done: false, to: quizUrl({ ids: due, title: '復習' }) },
      { id: 'm3', kind: 'quiz', title: 'タックスの問題', detail: '学科', minutes: 5, done: false, to: quizUrl({ track: 'gakka', field: 'tax' }) },
    ],
    wrongQuestions,
    favoriteQuestionIds: ['g-life-2', 'j-estate-1'],
    favoriteTermIds: ['legal-share', 'loss-offset', 'coverage'],
    reviewHistory: [
      { date: ago(0), questionId: 'g-risk-1', correct: true },
      { date: ago(1), questionId: 'g-tax-2', correct: false },
      { date: ago(3), questionId: 'g-life-1', correct: true },
    ],
    mockResults: [
      { date: ago(6), track: 'gakka', score: 34 },
      { date: ago(13), track: 'jitsugi', score: 55 },
    ],
    badges: [
      { id: 'b1', title: 'はじめの一歩', condition: '最初の学習を完了', earnedAt: ago(29) },
      { id: 'b2', title: '7日連続', condition: '7日続けて学習', earnedAt: ago(0) },
      { id: 'b3', title: '100問', condition: '100問に回答', earnedAt: ago(5) },
      { id: 'b4', title: '合格圏', condition: '模擬試験で合格点', earnedAt: null },
    ],
  }
}
