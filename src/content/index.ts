/** 画面からコンテンツを使うときの唯一の入口。制度データの埋め込みはここで済ませる。 */
import { regulationKeysIn, resolveTokens } from '../lib/tokens'
import type { FieldId } from '../types/content'
import { fields } from './fields'
import { formulaSource } from './formulas'
import { lessonSource } from './lessons'
import { questionSource } from './questions'
import { termSource } from './terms'

export { fields }
export const lessons = resolveTokens(lessonSource)
/** 理解度チェックに使う問題は、その単元の問題として扱う */
const lessonByQuestion = new Map(lessonSource.flatMap((l) => l.checkQuestionIds.map((id) => [id, l.id] as const)))
export const questions = resolveTokens(questionSource).map((q) => ({ ...q, lessonId: q.lessonId ?? lessonByQuestion.get(q.id) }))
export const terms = resolveTokens(termSource)
export const formulas = resolveTokens(formulaSource)

const regulationKeysByQuestion = new Map(questionSource.map((q) => [q.id, regulationKeysIn(q)]))
export const regulationKeysOf = (questionId: string) => regulationKeysByQuestion.get(questionId) ?? []

export const findField = (id: string | undefined) => fields.find((f) => f.id === id)
export const findLesson = (id: string | undefined | null) => lessons.find((l) => l.id === id)
export const findQuestion = (id: string) => questions.find((q) => q.id === id)
export const questionsOfLesson = (lessonId: string) => questions.filter((q) => q.lessonId === lessonId)
export const findTerm = (id: string | undefined) => terms.find((t) => t.id === id)
export const fieldName = (id: FieldId) => findField(id)!.shortName
