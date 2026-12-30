import type { Field } from '../types/content'

export const fields: Field[] = [
  {
    id: 'life',
    name: 'ライフプランニングと資金計画',
    shortName: 'ライフプラン',
    summary: '人生の三大資金、社会保険、公的年金',
    units: [
      { title: 'FPの仕事と関連法規' },
      { title: '6つの係数', lessonId: 'life-coefficients' },
      { title: '住宅取得の資金計画' },
      { title: '社会保険のしくみ' },
      { title: '公的年金' },
    ],
  },
  {
    id: 'risk',
    name: 'リスク管理',
    shortName: 'リスク管理',
    summary: '生命保険、損害保険、第三分野の保険',
    units: [
      { title: '保険の基本原則' },
      { title: '生命保険の3つの基本型', lessonId: 'risk-insurance-types' },
      { title: '個人年金と医療保険' },
      { title: '損害保険' },
      { title: '保険と税金' },
    ],
  },
  {
    id: 'asset',
    name: '金融資産運用',
    shortName: '金融資産運用',
    summary: '経済指標、債券、株式、投資信託',
    units: [
      { title: '経済と金融の基礎' },
      { title: '金利と債券価格', lessonId: 'asset-bond-price' },
      { title: '株式投資' },
      { title: '投資信託' },
      { title: '資産を守る制度' },
    ],
  },
  {
    id: 'tax',
    name: 'タックスプランニング',
    shortName: 'タックス',
    summary: '所得税のしくみ、控除、確定申告',
    units: [
      { title: '所得税が決まるまで', lessonId: 'tax-income-flow' },
      { title: '10種類の所得' },
      { title: '損益通算' },
      { title: '所得控除と税額控除' },
      { title: '確定申告と源泉徴収' },
    ],
  },
  {
    id: 'estate',
    name: '不動産',
    shortName: '不動産',
    summary: '登記、取引、法令上の制限、税金',
    units: [
      { title: '不動産の登記と調査' },
      { title: '不動産の取引' },
      { title: '建蔽率と容積率', lessonId: 'estate-coverage' },
      { title: '不動産の税金' },
      { title: '不動産の有効活用' },
    ],
  },
  {
    id: 'inherit',
    name: '相続・事業承継',
    shortName: '相続',
    summary: '相続のルール、遺言、相続税、贈与税',
    units: [
      { title: '相続人と法定相続分', lessonId: 'inherit-share' },
      { title: '相続の承認と放棄' },
      { title: '遺言と遺産分割' },
      { title: '相続税の計算' },
      { title: '贈与税' },
    ],
  },
]
