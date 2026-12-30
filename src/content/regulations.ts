import type { Regulation } from '../types/content'
import { lawBaseDate } from './exam'

/**
 * 改正の可能性がある制度の値は、必ずここで一元管理する。
 * 教材や問題の本文には数値を直接書かず {{key}} と書く。
 */
const man = (yen: number) => { const n = Math.round(yen * 100) / 100; return n >= 10000 ? `${Math.floor(n / 10000)}億${n % 10000 ? `${(n % 10000).toLocaleString('ja-JP')}万` : ''}円` : `${n.toLocaleString('ja-JP')}万円` }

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
const quakeLoss = { large: 60, half: 30 }
const addPremium = 400
const addBenefit = 200
const dependentNormal = 38
const dependentSpecial = 63
const loanRate = 0.7
const giftSettlement = 2500
const settlementRate = 20
const homeLightRate = 14.21
const longRate = 20.315
const shortRate = 39.63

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

const survivor = { name: '日本年金機構 遺族厚生年金', url: 'https://www.nenkin.go.jp/service/jukyu/seido/izokunenkin/jukyu-yoken/20150424.html' }
const disability = { name: '日本年金機構 障害年金ガイド（令和8年度版）', url: 'https://www.nenkin.go.jp/service/pamphlet/kyufu.files/LK03-2.pdf' }
const addition = { name: '日本年金機構 付加保険料の納付', url: 'https://www.nenkin.go.jp/service/kokunen/hokenryo/fukanofu.html' }
const benefitDays = { name: 'ハローワーク 基本手当の所定給付日数', url: 'https://www.hellowork.mhlw.go.jp/insurance/insurance_benefitdays.html' }
const childcare = { name: '厚生労働省 育児休業等給付Q&A', url: 'https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000158500.html' }
const dependents = nta('1180', '扶養控除', 'shotoku')
const furusato = { name: '総務省 ふるさと納税の流れ', url: 'https://www.soumu.go.jp/main_sosiki/jichi_zeisei/czaisei/czaisei_seido/furusato/mechanism/procedure.html' }
const homeLight = nta('3305', 'マイホームを売ったときの軽減税率の特例', 'joto')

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
  reg('edu.limit', '国の教育ローンの融資限度額（子ども1人・原則）', man(350), { name: '日本政策金融公庫 教育一般貸付', url: 'https://www.jfc.go.jp/n/finance/search/ippan.html' }),
  reg('birth.lump', '出産育児一時金（産科医療補償制度の加入機関）', man(50), { name: '協会けんぽ 出産育児一時金', url: 'https://www.kyoukaikenpo.or.jp/benefit/childbirth/002/index.html' }),
  reg('job.days90', '基本手当の所定給付日数（自己都合・10年未満）', '90日', benefitDays),
  reg('job.days120', '基本手当の所定給付日数（自己都合・10年以上20年未満）', '120日', benefitDays),
  reg('job.days150', '基本手当の所定給付日数（自己都合・20年以上）', '150日', benefitDays),
  reg('childcare.first', '育児休業給付金の給付率（180日目まで）', '67%', childcare),
  reg('childcare.later', '育児休業給付金の給付率（181日目から）', '50%', childcare),
  reg('pension.disability', '障害基礎年金の1級の額（2級に対する倍率）', '1.25倍', disability),
  reg('pension.survivor', '遺族厚生年金の額（報酬比例部分に対する割合）', '4分の3', survivor),
  reg('pension.addPremium', '国民年金の付加保険料（月額）', `${addPremium}円`, addition),
  reg('pension.addBenefit', '付加年金の年額（納付1ヵ月あたり）', `${addBenefit}円`, addition),
  // リスク管理
  reg('insurer.rate', '生命保険会社の破綻時に補償される責任準備金等の割合（原則）', '90%', { name: '生命保険契約者保護機構 破綻時の補償内容', url: 'https://www.seihohogo.jp/qa/qa12.html' }),
  reg('quake.range', '地震保険の保険金額（主契約の火災保険に対する割合）', `${quakeRange[0]}%〜${quakeRange[1]}%`, quake),
  reg('quake.building', '地震保険の上限（居住用建物）', man(5000), quake),
  reg('quake.contents', '地震保険の上限（家財）', man(1000), quake),
  reg('jibai.death', '自賠責保険の限度額（死亡・被害者1人あたり）', man(3000), jibai),
  reg('jibai.injury', '自賠責保険の限度額（傷害・被害者1人あたり）', man(120), jibai),
  reg('deduct.life', '生命保険料控除の合計の上限（所得税）', man(12), nta('1140', '生命保険料控除', 'shotoku')),
  reg('deduct.quake', '地震保険料控除の上限（所得税）', man(5), kurashi),
  reg('quake.full', '地震保険の支払割合（全損）', '100%', quake),
  reg('quake.large', '地震保険の支払割合（大半損）', `${quakeLoss.large}%`, quake),
  reg('quake.half', '地震保険の支払割合（小半損）', `${quakeLoss.half}%`, quake),
  reg('quake.part', '地震保険の支払割合（一部損）', '5%', quake),
  reg('deduct.lifeEach', '介護医療保険料控除の上限（所得税・2012年以後の契約）', man(4), nta('1140', '生命保険料控除', 'shotoku')),
  // 金融資産運用
  reg('bond.min', '個人向け国債の最低金利（年率）', '0.05%', { name: '財務省 個人向け国債', url: 'https://www.mof.go.jp/jgbs/individual/kojinmuke/' }),
  reg('stock.carry', '上場株式の譲渡損失の繰越期間', '3年間', nta('1474', '上場株式等に係る譲渡損失の損益通算及び繰越控除', 'shotoku')),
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
  reg('loss.carry', '純損失・雑損失の繰越期間（原則）', '3年間', nta('2070', '青色申告制度', 'shotoku')),
  reg('dependent.normal', '扶養控除（一般の控除対象扶養親族）', man(dependentNormal), dependents),
  reg('dependent.special', '扶養控除（特定扶養親族）', man(dependentSpecial), dependents),
  reg('loan.rate', '住宅ローン控除の控除率', `${loanRate}%`, { name: '国土交通省 住宅ローン減税', url: 'https://www.mlit.go.jp/jutakukentiku/house/jutakukentiku_house_tk2_000017.html' }),
  reg('final.return', '準確定申告の期限（相続の開始を知った日の翌日から）', '4ヵ月', nta('2022', '準確定申告', 'shotoku')),
  reg('furusato.count', 'ふるさと納税のワンストップ特例を使える寄附先の数', '5団体', furusato),
  reg('furusato.floor', 'ふるさと納税の自己負担額（年間）', '2,000円', furusato),
  // 不動産
  reg('city.rate', '都市計画税の制限税率', '0.3%', { name: '総務省 都市計画税', url: 'https://www.soumu.go.jp/main_sosiki/jichi_zeisei/czaisei/czaisei_seido/149767_10.html' }),
  reg('cost.rate', '概算取得費（譲渡価額に対する割合）', '5%', nta('3258', '取得費が分からないとき', 'joto')),
  reg('home.lightLimit', '居住用財産の軽減税率を使える課税譲渡所得', man(6000), homeLight),
  reg('home.light', '居住用財産の軽減税率（復興特別所得税・住民税を含む）', `${homeLightRate}%`, homeLight),
  reg('condo.rebuild', 'マンションの建替え決議に必要な賛成（原則）', '5分の4以上', { name: '法務省 区分所有法の改正について（令和8年4月）', url: 'https://www.moj.go.jp/content/001460460.pdf' }),
  reg('fixed.rate', '固定資産税の標準税率', '1.4%', fixedTax),
  reg('fixed.small', '小規模住宅用地の固定資産税の課税標準（200㎡以下の部分）', '6分の1', fixedTax),
  reg('land.long', '土地建物の長期譲渡所得の税率（復興特別所得税を含む）', `${longRate}%`, landSale),
  reg('land.short', '土地建物の短期譲渡所得の税率（復興特別所得税を含む）', `${shortRate}%`, landSale),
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
  reg('gift.settlement', '相続時精算課税の特別控除（累計）', man(giftSettlement), giftGuide),
  reg('gift.spouse', '贈与税の配偶者控除', man(2000), giftGuide),
  reg('settlement.rate', '相続時精算課税の税率', `${settlementRate}%`, { name: '国税庁 贈与税の申告のしかた（相続時精算課税）', url: 'https://www.nta.go.jp/taxes/tetsuzuki/shinsei/shinkoku/zoyo/tebiki2025/pdf/021.pdf' }),
  reg('inheritance.retire', '死亡退職金の非課税限度額（法定相続人1人あたり）', man(500), nta('4117', '死亡退職金', 'sozoku')),
  reg('small.business', '小規模宅地等の特例（特定事業用宅地等の限度面積）', '400㎡', nta('4124', '小規模宅地等の特例', 'sozoku')),
  reg('small.rental', '小規模宅地等の特例（貸付事業用宅地等の限度面積・減額割合）', '200㎡・50%', nta('4124', '小規模宅地等の特例', 'sozoku')),
]

/** 基礎になる値から計算する値。改正時は上の定数を直せば、問題の選択肢も連動する。 */
const inheritanceKeys = ['inheritance.base', 'inheritance.perHeir']
const deduction = (n: number) => inheritanceBase + inheritancePerHeir * n
const yen = (n: number) => `${Math.round(n).toLocaleString('ja-JP')}円`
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
  /** 年額80万円の年金を、70歳・75歳から受け取る場合 */
  'pension.late70of80': { value: yen(800000 * (1 + (lateRate * 60) / 100)), from: ['pension.late'] },
  'pension.late75of80': { value: yen(800000 * (1 + (lateRate * 120) / 100)), from: ['pension.late'] },
  'pension.add240': { value: yen(addBenefit * 240), from: ['pension.addBenefit'] },
  'pension.add240paid': { value: yen(addPremium * 240), from: ['pension.addPremium'] },
  /** 保険金額1,000万円の地震保険 */
  'quake.large1000': { value: man(quakeLoss.large * 10), from: ['quake.large'] },
  'quake.half1000': { value: man(quakeLoss.half * 10), from: ['quake.half'] },
  /** 差益120万円の一時所得 */
  'onetime.riskBefore': { value: man(120 - oneTimeSpecial), from: ['onetime.special'] },
  'onetime.risk': { value: man((120 - oneTimeSpecial) / 2), from: ['onetime.special'] },
  'retire.years35': { value: man(retireShort * 20 + retireLong * 15), from: ['retire.short', 'retire.long'] },
  'retire.years34': { value: man(retireShort * 20 + retireLong * 14), from: ['retire.short', 'retire.long'] },
  'retire.wrongShort35': { value: man(retireShort * 35), from: ['retire.short'] },
  /** 医療費48万円・補填10万円。人間ドック5万円は対象外 */
  'medical.example2': { value: man(48 - 10 - medicalFloor), from: ['medical.floor'] },
  'medical.wrong2': { value: man(48 - medicalFloor), from: ['medical.floor'] },
  'medical.wrong3': { value: man(53 - 10 - medicalFloor), from: ['medical.floor'] },
  /** 20歳・17歳・14歳の子 */
  'dependent.sum': { value: man(dependentSpecial + dependentNormal), from: ['dependent.special', 'dependent.normal'] },
  'dependent.wrongAll': { value: man(dependentSpecial + dependentNormal * 2), from: ['dependent.special', 'dependent.normal'] },
  'dependent.wrongNormal': { value: man(dependentNormal * 2), from: ['dependent.normal'] },
  /** 借入限度額2,000万円・年末残高2,500万円 */
  'loan.example': { value: man((2000 * loanRate) / 100), from: ['loan.rate'] },
  'loan.wrong': { value: man((2500 * loanRate) / 100), from: ['loan.rate'] },
  /** 譲渡益5,000万円の自宅 */
  'home.taxable5000': { value: man(5000 - homeSale), from: ['home.deduct'] },
  'home.lightTax': { value: man(((5000 - homeSale) * homeLightRate) / 100), from: ['home.deduct', 'home.light'] },
  'home.longTax': { value: man(((5000 - homeSale) * longRate) / 100), from: ['home.deduct', 'land.long'] },
  'home.shortTax': { value: man(((5000 - homeSale) * shortRate) / 100), from: ['home.deduct', 'land.short'] },
  /** 評価額1,800万円の住宅用地 */
  'fixed.base1800': { value: man(1800 / 6), from: ['fixed.small'] },
  'fixed.wrong1800': { value: man(1800 / 3), from: ['fixed.small'] },
  /** 相続時精算課税で3,000万円の贈与 */
  'settlement.rest3000': { value: man(3000 - giftBasic - giftSettlement), from: ['gift.basic', 'gift.settlement'] },
  'settlement.tax3000': { value: man(((3000 - giftBasic - giftSettlement) * settlementRate) / 100), from: ['gift.basic', 'gift.settlement', 'settlement.rate'] },
  'settlement.wrong3000': { value: man(((3000 - giftSettlement) * settlementRate) / 100), from: ['gift.settlement', 'settlement.rate'] },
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
