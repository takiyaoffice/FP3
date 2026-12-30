/** 保存データの読み書き。壊れたデータや書き込みの失敗で記録を失わないようにする。 */
import type { StudyData } from '../types/learning'
import { emptyData } from './progress'

const MAIN = 'fp3.study'
/** 1日1回、前日までの状態を控えておく場所 */
const BACKUP = 'fp3.study.backup'
/** 読み取れなかったデータを、消さずに残しておく場所 */
const BROKEN = 'fp3.study.broken'

const isObject = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v)
const isDate = (v: unknown): v is string => typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v)
const isCount = (v: unknown): v is number => typeof v === 'number' && Number.isFinite(v) && v >= 0
const strings = (v: unknown) => (Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string') : [])
const pick = <T>(v: unknown, ok: (x: unknown) => x is T): Record<string, T> =>
  isObject(v) ? (Object.fromEntries(Object.entries(v).filter(([, x]) => ok(x))) as Record<string, T>) : {}

/** 外から来たJSONを検査し、正しい部分だけを取り出す。学習記録と認められなければ null */
export function parseData(json: string): StudyData | null {
  let raw: unknown
  try {
    raw = JSON.parse(json)
  } catch {
    return null
  }
  if (!isObject(raw) || raw.version !== 1 || !isObject(raw.settings) || !isObject(raw.questions) || !isObject(raw.days)) return null
  const base = emptyData()
  const s = raw.settings
  const isDay = (v: unknown): v is StudyData['days'][string] => isObject(v) && isCount(v.seconds) && isCount(v.answers)
  const isQuestion = (v: unknown): v is StudyData['questions'][string] =>
    isObject(v) && isCount(v.answered) && isCount(v.correct) && isDate(v.lastAt) &&
    (v.review === undefined || (isObject(v.review) && isCount(v.review.stage) && isDate(v.review.on)))
  const isItem = (v: unknown) => isObject(v) && ['lesson', 'quiz', 'review', 'mock'].includes(v.kind as string) && strings(v.ids).length > 0
  const plan = raw.plan
  return {
    ...base,
    settings: {
      examDate: isDate(s.examDate) ? s.examDate : null,
      planStart: isDate(s.planStart) ? s.planStart : null,
      weeklyGoalMinutes: isCount(s.weeklyGoalMinutes) && s.weeklyGoalMinutes > 0 ? s.weeklyGoalMinutes : base.settings.weeklyGoalMinutes,
    },
    days: pick(Object.fromEntries(Object.entries(raw.days).filter(([k]) => isDate(k))), isDay),
    questions: pick(raw.questions, isQuestion),
    history: Array.isArray(raw.history)
      ? (raw.history.filter((h) => isObject(h) && isDate(h.date) && typeof h.questionId === 'string' && typeof h.correct === 'boolean') as StudyData['history'])
      : [],
    lessons: pick(raw.lessons, isDate),
    lastLessonId: typeof raw.lastLessonId === 'string' ? raw.lastLessonId : null,
    favoriteQuestionIds: strings(raw.favoriteQuestionIds),
    favoriteTermIds: strings(raw.favoriteTermIds),
    plan: isObject(plan) && isDate(plan.date) && Array.isArray(plan.items) && plan.items.every(isItem) ? (plan as unknown as StudyData['plan']) : null,
    mockResults: Array.isArray(raw.mockResults)
      ? (raw.mockResults.filter((m) => isObject(m) && isDate(m.date) && (m.track === 'gakka' || m.track === 'jitsugi') && isCount(m.score) && isCount(m.at) && isCount(m.seconds) && Array.isArray(m.items) && m.items.every((i) => isObject(i) && typeof i.id === 'string' && typeof i.correct === 'boolean')) as StudyData['mockResults'])
      : [],
    badges: pick(raw.badges, isDate),
  }
}

export function loadData(storage: Storage, today: string): StudyData {
  const main = storage.getItem(MAIN)
  if (main === null) return emptyData()
  const data = parseData(main)
  if (data) {
    const saved = storage.getItem(`${BACKUP}.date`)
    if (saved !== today) {
      storage.setItem(BACKUP, main)
      storage.setItem(`${BACKUP}.date`, today)
    }
    return data
  }
  storage.setItem(BROKEN, main)
  return parseData(storage.getItem(BACKUP) ?? '') ?? emptyData()
}

export const saveData = (storage: Storage, data: StudyData) => storage.setItem(MAIN, JSON.stringify(data))

export function clearData(storage: Storage) {
  for (const key of [MAIN, BACKUP, `${BACKUP}.date`, BROKEN]) storage.removeItem(key)
}

export const isDataKey = (key: string | null) => key === null || key === MAIN
