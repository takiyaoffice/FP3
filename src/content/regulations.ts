import type { Regulation } from '../types/content'
import { lawBaseDate } from './exam'

/**
 * 改正の可能性がある制度の値は、必ずここで一元管理する。
 * 教材や問題の本文には数値を直接書かず {{key}} と書く。
 */
const man = (n: number) => (n >= 10000 ? `${Math.floor(n / 10000)}億${n % 10000 ? `${(n % 10000).toLocaleString('ja-JP')}万` : ''}円` : `${n.toLocaleString('ja-JP')}万円`)

// 計算例にも使う値
const inheritanceBase = 3000
const inheritancePerHeir = 600
const insuranceExemption = 500
const giftBasic = 110
const retireShort = 40
const retireLong = 70
const homeSale = 3000
const medicalFloor = 10
const earlyRate = 0.4
const lateRate = 0.7
const quakeRange = [30, 50]
const nisaTsumitate = 120
const nisaGrowth = 240
const oneTimeSpecial = 50
const landRate = 80

const nta = (no: string, title: string, path: string) => ({
  name: `国税庁 No.${no} ${title}`,
  url: `https://www.nta.go.jp/taxes/shiraberu/taxanswer/${path}/${no}.htm`,
})
const kurashi = { name: '国税庁 暮らしの税情報（令和8年度版）', url: 'https://www.nta.go.jp/publication/pamph/koho/kurashi/pdf/000.pdf' }
const pension2026 = { name: '日本年金機構 令和8年4月分からの年金額等', url: 'https://www.nenkin.go.jp/oshirase/taisetu/kojin/2026/202604/0401.html' }
const quake = { name: '財務省 地震保険制度の概要', url: 'https://www.mof.go.jp/policy/financial_system/earthquake_insurance/jisin.htm' }
const jibai = { name: '国土交通省 自賠責保険の限度額', url: 'https://www.mlit.go.jp/jidosha/jibaiseki/about/payment/index.html' }
const nisa = { name: '金融庁 NISA特設サイト', url: 'https://www.fsa.go.jp/policy/nisa2/question/index.html' }
const landSale = { name: '国税庁 土地や建物を売ったとき', url: 'https://www.nta.go.jp/publication/pamph/koho/kurashi/html/05_3.htm' }
const fixedTax = { name: '総務省 固定資産税', url: 'https://www.soumu.go.jp/main_sosiki/jichi_zeisei/czaisei/czaisei_seido/150790_15.html' }
const giftGuide = { name: '国税庁 財産をもらったとき', url: 'https://www.nta.go.jp/publication/pamph/koho/kurashi/html/05_4.htm' }
const ninkei = { name: '協会けんぽ 任意継続の加入条件', url: 'https://www.kyoukaikenpo.or.jp/faq/voluntary_continuation/002/index.html' }

const reg = (key: string, label: string, value: string, source: Regulation['source'], verified = true): Regulation => ({
  key, label, value, source, verified, asOf: lawBaseDate,
})

export const regulations: Regulation[] = [
  // ライフプランニング
  reg('pension.premium', '国民年金の保険料（令和8年度・月額）', '17,920円', pension2026),
  reg('pension.full', '老齢基礎年金の満額（令和8年度・年額）', '847,300円', pension2026),
  reg('pension.qualify', '老齢基礎年金の受給資格期間', '10年', { name: '日本年金機構 老齢基礎年金の受給要件', url: 'https://www.nenkin.go.jp/service/jukyu/seido/roureinenkin/jukyu-yoken/20150401-02.html' }),
  reg('pension.early', '年金の繰上げによる減額率（1ヵ月あたり）', `${earlyRate}%`, { name: '日本年金機構 年金の繰上げ受給', url: 'https://www.nenkin.go.jp/service/jukyu/seido/roureinenkin/kuriage-kurisage/20140421-01.html' }),
  reg('pension.late', '年金の繰下げによる増額率（1ヵ月あたり）', `${lateRate}%`, { name: '日本年金機構 年金の繰下げ受給', url: 'https://www.nenkin.go.jp/service/jukyu/seido/roureinenkin/kuriage-kurisage/20140421-02.html' }),
  reg('health.sick', '傷病手当金の支給期間', '通算1年6ヵ月', { name: '協会けんぽ 傷病手当金', url: 'https://kyoukaikenpo.or.jp/g7/cat710/sb3160/sb3170/sbb31710/1950-271' }),
  reg('health.apply', '任意継続の申出期限（資格喪失日から）', '20日以内', ninkei),
  reg('health.continue', '任意継続の加入期間', '2年間', ninkei),
  reg('job.wait', '雇用保険 基本手当の待期期間', '7日間', { name: '厚生労働省 給付制限の見直し', url: 'https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000160564_00045.html' }),
  reg('job.restrict', '自己都合退職の給付制限（原則）', '1ヵ月', { name: '厚生労働省 給付制限の見直し', url: 'https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000160564_00045.html' }),
  // リスク管理
  reg('insurer.rate', '生命保険会社の破綻時に補償される責任準備金等の割合（原則）', '90%', { name: '生命保険契約者保護機構 破綻時の補償内容', url: 'https://www.seihohogo.jp/qa/qa12.html' }),
  reg('quake.range', '地震保険の保険金額（主契約の火災保険に対する割合）', `${quakeRange[0]}%〜${quakeRange[1]}%`, quake),
  reg('quake.building', '地震保険の上限（居住用建物）', man(5000), quake),
  reg('quake.contents', '地震保険の上限（家財）', man(1000), quake),
  reg('jibai.death', '自賠責保険の限度額（死亡・被害者1人あたり）', man(3000), jibai),
  reg('jibai.injury', '自賠責保険の限度額（傷害・被害者1人あたり）', man(120), jibai),
  reg('deduct.life', '生命保険料控除の合計の上限（所得税）', man(12), nta('1140', '生命保険料控除', 'shotoku')),
  reg('deduct.quake', '地震保険料控除の上限（所得税）', man(5), kurashi),
  // 金融資産運用
  reg('deposit.limit', '預金保険で保護される元本の上限（1金融機関・預金者1人あたり）', man(1000), { name: '金融庁 預金保険制度', url: 'https://www.fsa.go.jp/policy/payoff/' }),
  reg('investor.limit', '日本投資者保護基金の補償上限（顧客1人あたり）', man(1000), { name: '日本投資者保護基金 基金について', url: 'https://jipf.or.jp/about/' }),
  reg('nisa.tsumitate', 'NISA つみたて投資枠（年間）', man(nisaTsumitate), nisa),
  reg('nisa.growth', 'NISA 成長投資枠（年間）', man(nisaGrowth), nisa),
  reg('nisa.total', 'NISA 非課税保有限度額', man(1800), nisa),
  reg('nisa.growthTotal', 'NISA 非課税保有限度額のうち成長投資枠', man(1200), nisa),
  reg('securities.tax', '上場株式の配当・譲渡益などの税率', '20.315%', { name: '国税庁 株式・配当・利子と税', url: 'https://www.nta.go.jp/publication/pamph/koho/kurashi/html/04_5.htm' }),
  // タックスプランニング
  reg('retire.short', '退職所得控除（勤続20年以下の部分・1年あたり）', man(retireShort), { name: '国税庁 退職金と税', url: 'https://www.nta.go.jp/publication/pamph/koho/kurashi/html/02_3.htm' }),
  reg('retire.long', '退職所得控除（勤続20年を超える部分・1年あたり）', man(retireLong), { name: '国税庁 退職金と税', url: 'https://www.nta.go.jp/publication/pamph/koho/kurashi/html/02_3.htm' }),
  reg('onetime.special', '一時所得の特別控除', man(oneTimeSpecial), { name: '国税庁 No.1490 一時所得', url: 'https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1490qa.htm' }),
  reg('medical.floor', '医療費控除で差し引く金額（総所得金額等200万円以上の人）', man(medicalFloor), kurashi),
  reg('medical.max', '医療費控除の上限', man(200), kurashi),
  reg('filing.salary', '給与収入による確定申告の要否の基準', man(2000), nta('1900', '給与所得者で確定申告が必要な人', 'shotoku')),
  reg('filing.other', '給与・退職以外の所得による確定申告の要否の基準', man(20), nta('1900', '給与所得者で確定申告が必要な人', 'shotoku')),
  reg('filing.period', '所得税の確定申告期間', '翌年2月16日から3月15日まで', nta('2020', '確定申告', 'shotoku')),
  reg('blue.max', '青色申告特別控除の上限', man(65), nta('2072', '青色申告特別控除', 'shotoku')),
  // 不動産
  reg('fixed.rate', '固定資産税の標準税率', '1.4%', fixedTax),
  reg('fixed.small', '小規模住宅用地の固定資産税の課税標準（200㎡以下の部分）', '6分の1', fixedTax),
  reg('land.long', '土地建物の長期譲渡所得の税率（復興特別所得税を含む）', '20.315%', landSale),
  reg('land.short', '土地建物の短期譲渡所得の税率（復興特別所得税を含む）', '39.63%', landSale),
  reg('home.deduct', '居住用財産を譲渡した場合の特別控除', man(homeSale), landSale),
  // 相続・事業承継
  reg('inheritance.base', '相続税の基礎控除（定額部分）', man(inheritanceBase), nta('4152', '相続税の計算', 'sozoku')),
  reg('inheritance.perHeir', '相続税の基礎控除（法定相続人1人あたり）', man(inheritancePerHeir), nta('4152', '相続税の計算', 'sozoku')),
  reg('inheritance.insurance', '死亡保険金の非課税限度額（法定相続人1人あたり）', man(insuranceExemption), nta('4114', '死亡保険金', 'sozoku')),
  reg('inheritance.spouse', '配偶者の税額軽減の基準額', man(16000), nta('4158', '配偶者の税額の軽減', 'sozoku')),
  reg('inheritance.landArea', '小規模宅地等の特例（特定居住用宅地等の限度面積）', '330㎡', nta('4124', '小規模宅地等の特例', 'sozoku')),
  reg('inheritance.landRate', '小規模宅地等の特例（特定居住用宅地等の減額割合）', `${landRate}%`, nta('4124', '小規模宅地等の特例', 'sozoku')),
  reg('inheritance.registry', '相続登記の申請期限（取得を知った日から）', '3年以内', { name: '法務省 相続登記の申請義務化', url: 'https://www.moj.go.jp/MINJI/minji05_00599.html' }),
  reg('gift.basic', '贈与税の基礎控除（受贈者1人・年間）', man(giftBasic), nta('4402', '贈与税がかかる場合', 'zoyo')),
  reg('gift.settlement', '相続時精算課税の特別控除（累計）', man(2500), giftGuide),
  reg('gift.spouse', '贈与税の配偶者控除', man(2000), giftGuide),
]

/** 基礎になる値から計算する値。改正時は上の定数を直せば、問題の選択肢も連動する。 */
const inheritanceKeys = ['inheritance.base', 'inheritance.perHeir']
const deduction = (n: number) => inheritanceBase + inheritancePerHeir * n
const percent = (n: number) => `${Math.round(n * 10) / 10}%`
const derived: Record<string, { value: string; from: string[] }> = {
  ...Object.fromEntries([1, 2, 3, 4, 5].map((n) => [`inheritance.deduction${n}`, { value: man(deduction(n)), from: inheritanceKeys }])),
  'inheritance.insurance2': { value: man(insuranceExemption * 2), from: ['inheritance.insurance'] },
  'inheritance.insurance3': { value: man(insuranceExemption * 3), from: ['inheritance.insurance'] },
  /** 死亡保険金2,000万円・法定相続人3人の課税対象額 */
  'inheritance.insuranceTaxed': { value: man(2000 - insuranceExemption * 3), from: ['inheritance.insurance'] },
  /** 評価額6,000万円の自宅の敷地 */
  'inheritance.landCut': { value: man((6000 * landRate) / 100), from: ['inheritance.landRate'] },
  'inheritance.landAfter': { value: man((6000 * (100 - landRate)) / 100), from: ['inheritance.landRate'] },
  /** 火災保険金額2,000万円に付ける地震保険 */
  'quake.min2000': { value: man((2000 * quakeRange[0]) / 100), from: ['quake.range'] },
  'quake.max2000': { value: man((2000 * quakeRange[1]) / 100), from: ['quake.range'] },
  'nisa.year': { value: man(nisaTsumitate + nisaGrowth), from: ['nisa.tsumitate', 'nisa.growth'] },
  /** 課税価格1億円・法定相続人4人／3人の課税遺産総額 */
  'inheritance.taxable4': { value: man(10000 - deduction(4)), from: inheritanceKeys },
  'inheritance.taxable3': { value: man(10000 - deduction(3)), from: inheritanceKeys },
  /** 1年間に160万円の贈与を受けたときの課税価格 */
  'gift.taxable160': { value: man(160 - giftBasic), from: ['gift.basic'] },
  'retire.years20': { value: man(retireShort * 20), from: ['retire.short'] },
  'retire.years30': { value: man(retireShort * 20 + retireLong * 10), from: ['retire.short', 'retire.long'] },
  /** 退職金2,000万円・勤続30年 */
  'retire.noHalf': { value: man(2000 - retireShort * 20 - retireLong * 10), from: ['retire.short', 'retire.long'] },
  'retire.income': { value: man((2000 - retireShort * 20 - retireLong * 10) / 2), from: ['retire.short', 'retire.long'] },
  /** 差益100万円の一時所得 */
  'onetime.before': { value: man(100 - oneTimeSpecial), from: ['onetime.special'] },
  'onetime.half': { value: man((100 - oneTimeSpecial) / 2), from: ['onetime.special'] },
  'retire.wrongShort30': { value: man(retireShort * 30), from: ['retire.short'] },
  'retire.wrongLong30': { value: man(retireLong * 30), from: ['retire.long'] },
  /** 医療費35万円・補填5万円 */
  'medical.example': { value: man(35 - 5 - medicalFloor), from: ['medical.floor'] },
  'medical.wrong': { value: man(35 - medicalFloor), from: ['medical.floor'] },
  /** 譲渡益4,200万円 */
  'home.example': { value: man(4200 - homeSale), from: ['home.deduct'] },
  'pension.early60': { value: percent(earlyRate * 60), from: ['pension.early'] },
  'pension.late70': { value: percent(lateRate * 60), from: ['pension.late'] },
  'pension.late75': { value: percent(lateRate * 120), from: ['pension.late'] },
}

export function lookupRegulation(key: string): { value: string; from: string[] } {
  const direct = regulations.find((r) => r.key === key)
  if (direct) return { value: direct.value, from: [key] }
  const calc = derived[key]
  if (!calc) throw new Error(`制度データが見つかりません: ${key}`)
  return calc
}
