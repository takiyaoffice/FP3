import type { Choice, FieldId, JitsugiKind, Question } from '../../types/content'

/** 問題を短く書くための補助関数。分野と更新日をまとめて指定する。 */
export function questionBuilder(fieldId: FieldId, updatedAt: string) {
  type Extra = { terms?: string[]; plus?: string }
  type Material = { title: string; rows: [string, string][]; note?: string }
  type Practical = Extra & { material?: Material; steps?: string[] }
  /** 選択肢は [文, 解説]。正解は解説を書かず文だけにする */
  type Option = string | [string, string]

  const choices = (options: Option[]): { choices: Choice[]; answerIndex: number } => {
    const answers = options.flatMap((o, i) => (typeof o === 'string' ? [i] : []))
    if (answers.length !== 1) throw new Error(`正解は1つにしてください: ${JSON.stringify(options)}`)
    return { choices: options.map((o) => (typeof o === 'string' ? { text: o } : { text: o[0], note: o[1] })), answerIndex: answers[0] }
  }
  const common = (id: string, text: string, explanation: string, { terms = [], plus }: Extra) => ({
    id, fieldId, text, explanation, termIds: terms, supplement: plus, updatedAt,
  })

  return {
    /** 学科・正誤問題 */
    tf: (id: string, text: string, answer: boolean, explanation: string, otherNote: string, extra: Extra = {}): Question => ({
      ...common(id, text, explanation, extra), track: 'gakka', format: 'truefalse', answer, otherNote,
    }),
    /** 学科・三択問題 */
    ch: (id: string, text: string, options: Option[], explanation: string, extra: Extra = {}): Question => ({
      ...common(id, text, explanation, extra), track: 'gakka', format: 'choice', ...choices(options),
    }),
    /** 実技・三択問題 */
    jc: (id: string, kind: JitsugiKind, text: string, options: Option[], explanation: string, extra: Practical = {}): Question => ({
      ...common(id, text, explanation, extra), track: 'jitsugi', kind, format: 'choice', ...choices(options), material: extra.material, steps: extra.steps,
    }),
    /** 実技・数値入力問題 */
    jn: (id: string, text: string, answer: number, unit: string, explanation: string, otherNote: string, extra: Practical = {}): Question => ({
      ...common(id, text, explanation, extra), track: 'jitsugi', kind: 'calc', format: 'numeric', answer, unit, otherNote, material: extra.material, steps: extra.steps,
    }),
  }
}
