/** 途中でやめた演習。学習記録とは別に、直近の1件だけを残す。 */
import type { Answer } from './quiz'

export interface QuizSession {
  title: string
  ids: string[]
  answers: Answer[]
  lessonId: string | null
}

const KEY = 'fp3.session'

export function loadSession(): QuizSession | null {
  try {
    const s = JSON.parse(window.localStorage.getItem(KEY) ?? 'null') as QuizSession | null
    return s && Array.isArray(s.ids) && Array.isArray(s.answers) && s.answers.length < s.ids.length ? s : null
  } catch {
    return null
  }
}

export function saveSession(session: QuizSession | null) {
  try {
    if (session) window.localStorage.setItem(KEY, JSON.stringify(session))
    else window.localStorage.removeItem(KEY)
  } catch {
    // 再開できなくなるだけなので、演習は続ける
  }
}
