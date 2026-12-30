/** 画面からコンテンツを使うときの唯一の入口。制度データの埋め込みはここで済ませる。 */
import { regulationKeysIn, resolveTokens } from '../lib/tokens'
import type { FieldId } from '../types/content'
import { fields } from './fields'
import { lessonSource } from './lessons'
import { gakkaSource } from './questions/gakka'
import { jitsugiSource } from './questions/jitsugi'
import { termSource } from './terms'

const questionSource = [...gakkaSource, ...jitsugiSource]

export { fields }
export const lessons = resolveTokens(lessonSource)
export const questions = resolveTokens(questionSource)
export const terms = resolveTokens(termSource)

const regulationKeysByQuestion = new Map(questionSource.map((q) => [q.id, regulationKeysIn(q)]))
export const regulationKeysOf = (questionId: string) => regulationKeysByQuestion.get(questionId) ?? []

export const findField = (id: string | undefined) => fields.find((f) => f.id === id)
export const findLesson = (id: string | undefined | null) => lessons.find((l) => l.id === id)
export const findQuestion = (id: string) => questions.find((q) => q.id === id)
export const findTerm = (id: string | undefined) => terms.find((t) => t.id === id)
export const fieldName = (id: FieldId) => findField(id)!.shortName
