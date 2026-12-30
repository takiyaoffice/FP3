import { lookupRegulation } from '../content/regulations'

const TOKEN = /\{\{([\w.]+)\}\}/g

/** オブジェクト内のすべての文字列について、{{key}} を制度データの値に置き換える。 */
export function resolveTokens<T>(input: T): T {
  if (typeof input === 'string')
    return input.replace(TOKEN, (_, key: string) => lookupRegulation(key).value) as T
  if (Array.isArray(input)) return input.map(resolveTokens) as T
  if (input && typeof input === 'object')
    return Object.fromEntries(Object.entries(input).map(([k, v]) => [k, resolveTokens(v)])) as T
  return input
}

/** コンテンツが参照している制度データの key 一覧。改正時の影響範囲の特定に使う。 */
export function regulationKeysIn(input: unknown): string[] {
  const keys = [...JSON.stringify(input).matchAll(TOKEN)].flatMap((m) => lookupRegulation(m[1]).from)
  return [...new Set(keys)]
}
