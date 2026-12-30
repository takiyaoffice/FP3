import { useEffect, useMemo, useState, useSyncExternalStore } from 'react'
import { today as getToday } from '../lib/date'
import { buildRecord } from '../lib/progress'
import { getState, subscribe } from '../lib/store'

/** 日付をまたいで開いたままでも、表示を新しい日に切り替える */
export function useToday(): string {
  const [today, setToday] = useState(getToday)
  useEffect(() => {
    const check = () => setToday(getToday())
    const timer = window.setInterval(check, 60_000)
    document.addEventListener('visibilitychange', check)
    return () => {
      window.clearInterval(timer)
      document.removeEventListener('visibilitychange', check)
    }
  }, [])
  return today
}

export function useStudyData() {
  return useSyncExternalStore(subscribe, getState)
}

export function useLearningRecord() {
  const { data, saved } = useStudyData()
  const today = useToday()
  const record = useMemo(() => buildRecord(data, today), [data, today])
  return { record, data, saved, today }
}
