import { useMemo } from 'react'
import { today as getToday } from '../lib/date'
import { createSampleRecord } from '../sample/learningRecord'
import type { LearningRecord } from '../types/learning'

/**
 * 学習記録の唯一の入口。STEP 3 で端末内の保存データに差し替える。
 * isSample が true の間、画面には必ず「サンプル」と表示する。
 */
export function useLearningRecord(): { record: LearningRecord; today: string; isSample: boolean } {
  const today = getToday()
  const record = useMemo(() => createSampleRecord(today), [today])
  return { record, today, isSample: true }
}
