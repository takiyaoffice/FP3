/** 教材・問題・用語など「コンテンツ」の型。画面やユーザーの学習記録には依存しない。 */

export type FieldId = 'life' | 'risk' | 'asset' | 'tax' | 'estate' | 'inherit'

export interface Field {
  id: FieldId
  name: string
  shortName: string
  summary: string
  /** 学習順の単元。lessonId がないものは教材が未作成 */
  units: { title: string; lessonId?: string }[]
}

export type DiagramId =
  | 'coefficients'
  | 'insurance-types'
  | 'bond-seesaw'
  | 'tax-flow'
  | 'coverage-ratio'
  | 'legal-share'

/** 図解。専用の図は id、汎用の図はデータだけで作れる kind で指定する。 */
export type DiagramSpec = { caption: string } & (
  | { id: DiagramId }
  /** 手順。[見出し, 説明] */
  | { kind: 'flow'; steps: [string, string][] }
  /** タブで切り替える比較。項目は3つまで */
  | { kind: 'compare'; items: { name: string; rows: [string, string][]; note?: string }[] }
  /** 時系列。[時期, 内容] */
  | { kind: 'timeline'; points: [string, string][] }
  /** 積み重ね。上の段から順に [名前, 説明] */
  | { kind: 'layers'; layers: [string, string][] }
)

export interface Lesson {
  id: string
  fieldId: FieldId
  title: string
  minutes: number
  lead: string
  sections: { heading: string; body: string }[]
  diagram: DiagramSpec
  example: { title: string; body: string }
  examPoints: string[]
  termIds: string[]
  relatedLessonIds: string[]
  checkQuestionIds: string[]
  updatedAt: string
}

export type Track = 'gakka' | 'jitsugi'
export type JitsugiKind = 'calc' | 'document' | 'case'

interface QuestionBase {
  id: string
  fieldId: FieldId
  /** 対応する単元。単元ごとの練習と、つまずきの分析に使う */
  lessonId?: string
  text: string
  /** 問題文とともに示す資料 */
  material?: { title: string; rows: [string, string][]; note?: string }
  explanation: string
  /** 計算問題の手順 */
  steps?: string[]
  termIds: string[]
  supplement?: string
  updatedAt: string
}

export interface Choice {
  text: string
  /** 正解以外の選択肢についての解説 */
  note?: string
}

export type Answerable =
  | { format: 'truefalse'; answer: boolean; otherNote: string }
  | { format: 'choice'; choices: Choice[]; answerIndex: number }
  | { format: 'numeric'; answer: number; unit: string; otherNote: string }

export type Question = QuestionBase &
  Answerable &
  ({ track: 'gakka' } | { track: 'jitsugi'; kind: JitsugiKind })

export interface Term {
  id: string
  fieldId: FieldId
  name: string
  reading: string
  meaning: string
  example: string
  examPoint: string
}

/** 重要公式。questionIds は、その公式を使う練習問題 */
export interface Formula {
  id: string
  fieldId: FieldId
  name: string
  formula: string
  use: string
  /** 計算例の手順 */
  steps: string[]
  questionIds: string[]
}

/** 改正の可能性がある制度の値。教材・問題からは {{key}} で参照する。 */
export interface Regulation {
  key: string
  label: string
  value: string
  /** この値を確認した時点の法令基準日 */
  asOf: string
  source: { name: string; url: string }
  /** 出典ページの内容と照合済みか。false の値は公開前に必ず確認する */
  verified: boolean
}

export interface UpdateEntry {
  id: string
  date: string
  kind: 'law' | 'content' | 'app'
  title: string
  body: string
}
