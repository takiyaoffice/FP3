import type { Regulation } from '../types/content'
import { lawBaseDate } from './exam'

/**
 * 改正の可能性がある制度の値は、必ずここで一元管理する。
 * 教材や問題の本文には数値を直接書かず {{key}} と書く。
 */
const inheritanceBase = 3000
const inheritancePerHeir = 600
const yen = (man: number) => `${man.toLocaleString('ja-JP')}万円`

const nta4152 = {
  name: '国税庁 No.4152 相続税の計算',
  url: 'https://www.nta.go.jp/taxes/shiraberu/taxanswer/sozoku/4152.htm',
}

export const regulations: Regulation[] = [
  {
    key: 'deposit.limit',
    label: '預金保険で保護される元本の上限（1金融機関・預金者1人あたり）',
    value: yen(1000),
    asOf: lawBaseDate,
    source: { name: '金融庁 預金保険制度', url: 'https://www.fsa.go.jp/policy/payoff/' },
  },
  {
    key: 'inheritance.base',
    label: '相続税の基礎控除（定額部分）',
    value: yen(inheritanceBase),
    asOf: lawBaseDate,
    source: nta4152,
  },
  {
    key: 'inheritance.perHeir',
    label: '相続税の基礎控除（法定相続人1人あたり）',
    value: yen(inheritancePerHeir),
    asOf: lawBaseDate,
    source: nta4152,
  },
]

/** 基礎になる値から計算する値。{{inheritance.deduction2}} のように人数を付けて使う。 */
const derived: Record<string, { value: string; from: string[] }> = Object.fromEntries(
  [1, 2, 3, 4, 5].map((n) => [
    `inheritance.deduction${n}`,
    {
      value: yen(inheritanceBase + inheritancePerHeir * n),
      from: ['inheritance.base', 'inheritance.perHeir'],
    },
  ]),
)

export function lookupRegulation(key: string): { value: string; from: string[] } {
  const direct = regulations.find((r) => r.key === key)
  if (direct) return { value: direct.value, from: [key] }
  const calc = derived[key]
  if (!calc) throw new Error(`制度データが見つかりません: ${key}`)
  return calc
}
