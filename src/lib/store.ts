/** 学習記録の置き場所。画面からは hooks/useLearningRecord.ts と、ここの更新関数だけを使う。 */
import type { StudyData } from '../types/learning'
import { today } from './date'
import { clearData, isDataKey, loadData, saveData } from './persist'
import { makePlan } from './plan'
import { awardBadges, emptyData } from './progress'

export interface StoreState {
  data: StudyData
  /** 端末に保存できているか。保存できないブラウザ設定や容量不足のとき false */
  saved: boolean
}

function load(): StoreState {
  try {
    return { data: loadData(window.localStorage, today()), saved: true }
  } catch {
    return { data: emptyData(), saved: false }
  }
}

let state = load()
const listeners = new Set<() => void>()

function publish(data: StudyData, saved: boolean) {
  state = { data, saved }
  listeners.forEach((l) => l())
}

export const getState = () => state

export function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

export function updateData(change: (data: StudyData, today: string) => StudyData) {
  const t = today()
  const data = awardBadges(change(state.data, t), t)
  if (data === state.data) return
  try {
    saveData(window.localStorage, data)
    publish(data, true)
  } catch {
    publish(data, false)
  }
}

/** 日付が変わっていたら、その日の計画を作る */
export const ensurePlan = () => updateData((d, t) => (d.plan?.date === t ? d : { ...d, plan: makePlan(d, t) }))

export function resetData() {
  try {
    clearData(window.localStorage)
    publish(emptyData(), true)
  } catch {
    publish(emptyData(), false)
  }
  ensurePlan()
}

// 別のタブで学習したときに、古い内容で上書きしないよう読み直す
window.addEventListener('storage', (e) => {
  if (isDataKey(e.key)) {
    const next = load()
    publish(next.data, next.saved)
  }
})
