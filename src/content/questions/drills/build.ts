import type { FieldId, JitsugiKind, Question } from '../../../types/content'
import { questionBuilder } from '../build'

type Option = string | [string, string]
interface Practical {
  /** 資料：[見出し, 行, 注記] */
  m?: [string, [string, string][], string?]
  /** 計算の手順 */
  s?: string[]
  /** 関連用語のID */
  t?: string[]
}

/**
 * 単元ごとの練習問題を短く書くための補助。番号は学習記録と結び付くIDになるため、
 * 公開後は変更も使い回しもしない（問題をやめるときは欠番にする）。
 */
export function drills(fieldId: FieldId, updatedAt: string) {
  const b = questionBuilder(fieldId, updatedAt)
  const g = (n: number) => `g-${fieldId}-${n}`
  const j = (n: number) => `j-${fieldId}-${n}`
  const extra = ({ m, s, t }: Practical) => ({ terms: t, steps: s, material: m && { title: m[0], rows: m[1], note: m[2] } })
  const kit = {
    /** 学科・正誤 */
    t: (n: number, text: string, answer: boolean, explanation: string, note: string, ...terms: string[]) => b.tf(g(n), text, answer, explanation, note, { terms }),
    /** 学科・三択 */
    c: (n: number, text: string, options: Option[], explanation: string, ...terms: string[]) => b.ch(g(n), text, options, explanation, { terms }),
    /** 実技・三択 */
    p: (n: number, kind: JitsugiKind, text: string, options: Option[], explanation: string, x: Practical = {}) => b.jc(j(n), kind, text, options, explanation, extra(x)),
    /** 実技・数値入力 */
    n: (n: number, text: string, answer: number, unit: string, explanation: string, note: string, x: Practical = {}) => b.jn(j(n), text, answer, unit, explanation, note, extra(x)),
  }
  return (lessonId: string, make: (k: typeof kit) => Question[]): Question[] => make(kit).map((q) => ({ ...q, lessonId }))
}
