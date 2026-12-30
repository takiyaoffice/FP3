import type { Question } from '../../types/content'

const updatedAt = '2026-12-30'

/** 日本FP協会「資産設計提案業務」を想定した問題 */
export const jitsugiSource: Question[] = [
  {
    id: 'j-life-1', track: 'jitsugi', kind: 'document', fieldId: 'life', format: 'choice', answerIndex: 1, updatedAt,
    text: '下記は佐藤家の財産の状況である。佐藤家のバランスシート上の純資産の額はいくらか。',
    material: {
      title: '佐藤家の財産の状況（時価）',
      rows: [
        ['預貯金', '500万円'],
        ['株式・投資信託', '300万円'],
        ['生命保険（解約返戻金相当額）', '100万円'],
        ['土地・建物', '2,800万円'],
        ['その他の動産', '200万円'],
        ['住宅ローン残高', '2,100万円'],
        ['自動車ローン残高', '100万円'],
      ],
    },
    choices: [
      { text: '1,600万円', note: '生命保険の解約返戻金相当額100万円を、資産に入れ忘れたときの金額です。' },
      { text: '1,700万円' },
      { text: '3,900万円', note: '資産の合計額です。ここから負債を差し引く必要があります。' },
    ],
    explanation: '純資産は、資産の合計から負債の合計を差し引いて求めます。資産は取得時の価格ではなく、時価で計上します。',
    steps: ['資産合計：500+300+100+2,800+200=3,900万円', '負債合計：2,100+100=2,200万円', '純資産：3,900−2,200=1,700万円'],
    termIds: ['cash-flow-table'],
  },
  {
    id: 'j-life-2', track: 'jitsugi', kind: 'calc', fieldId: 'life', format: 'numeric', answer: 8807600, unit: '円', updatedAt,
    text: '毎年末に40万円ずつ、年利1.0%で複利運用しながら20年間積み立てた場合、20年後の合計額はいくらになるか。下記の係数から適切なものを選んで計算しなさい。',
    material: {
      title: '係数早見表（年利1.0%・20年）',
      rows: [['終価係数', '1.220'], ['減債基金係数', '0.045'], ['年金終価係数', '22.019']],
      note: '税金や手数料は考慮しない',
    },
    explanation: '「毎年の積立額 → 将来の合計額」を求めるので、年金終価係数を使います。',
    steps: ['知っている金額：毎年の積立額 400,000円', '使う係数：年金終価係数 22.019', '400,000円×22.019=8,807,600円'],
    otherNote: '終価係数は、最初にまとめて預けた元本に使います。減債基金係数は、将来の目標額から毎年の積立額を求めるときに使います。',
    termIds: ['future-value'],
  },
  {
    id: 'j-life-3', track: 'jitsugi', kind: 'case', fieldId: 'life', format: 'choice', answerIndex: 2, updatedAt,
    text: 'ファイナンシャル・プランナーの行為のうち、関連法規に照らして最も不適切なものはどれか。',
    choices: [
      { text: '社会保険労務士の資格を有しないFPが、公的年金制度の一般的なしくみを説明した。', note: '適切です。制度の一般的な説明は、社会保険労務士でなくても行えます。' },
      { text: '生命保険募集人の登録をしていないFPが、生命保険の一般的なしくみを説明した。', note: '適切です。募集や勧誘にあたらない一般的な説明は、登録がなくても行えます。' },
      { text: '税理士の資格を有しないFPが、顧客の確定申告書を無償で作成した。' },
    ],
    explanation: '個別の税務相談や税務書類の作成は、有償か無償かにかかわらず、税理士の資格がなければ行えません。',
    termIds: [],
    supplement: '「一般的な説明」は可、「個別具体的な判断や書類の作成」は不可、が判断の目安です。',
  },
  {
    id: 'j-asset-1', track: 'jitsugi', kind: 'document', fieldId: 'asset', format: 'choice', answerIndex: 0, updatedAt,
    text: '下記の資料に基づくX社株式のPER（株価収益率）はいくらか。',
    material: {
      title: 'X社の株式データ',
      rows: [['株価', '1,500円'], ['1株あたり純利益', '100円'], ['1株あたり純資産', '1,250円'], ['1株あたり年間配当金', '45円']],
    },
    choices: [
      { text: '15倍' },
      { text: '1.2倍', note: '株価を1株あたり純資産で割った、PBR（株価純資産倍率）です。' },
      { text: '3%', note: '1株あたり年間配当金を株価で割った、配当利回りです。' },
    ],
    explanation: 'PERは、株価が1株あたり純利益の何倍かを示します。',
    steps: ['PER=株価÷1株あたり純利益', '1,500円÷100円=15倍'],
    termIds: ['per'],
  },
  {
    id: 'j-estate-1', track: 'jitsugi', kind: 'calc', fieldId: 'estate', format: 'numeric', answer: 120, unit: '㎡', updatedAt,
    text: '下記の土地に建物を建てる場合、建築面積の最高限度は何㎡か。',
    material: {
      title: '土地の条件',
      rows: [['敷地面積', '200㎡'], ['指定建蔽率', '60%'], ['指定容積率', '200%']],
      note: '記載のない条件は考慮しない',
    },
    explanation: '建築面積の上限を求めるので、使うのは建蔽率です。',
    steps: ['建築面積の上限=敷地面積×建蔽率', '200㎡×60%=120㎡'],
    otherNote: '指定容積率200%をかけた400㎡は、延べ面積の計算です。建築面積の上限ではありません。',
    termIds: ['coverage', 'floor-area-ratio'],
  },
  {
    id: 'j-inherit-1', track: 'jitsugi', kind: 'case', fieldId: 'inherit', format: 'choice', answerIndex: 1, updatedAt,
    text: '田中さんが死亡し、相続人は配偶者、長男、長女の3人である。長女は相続の放棄をした。相続税の計算における遺産に係る基礎控除額はいくらか。',
    material: {
      title: '田中家の状況',
      rows: [['配偶者', '相続する'], ['長男', '相続する'], ['長女', '相続を放棄']],
    },
    choices: [
      { text: '{{inheritance.deduction2}}', note: '長女を数えずに2人で計算した金額です。放棄した人も人数に含めます。' },
      { text: '{{inheritance.deduction3}}' },
      { text: '{{inheritance.deduction4}}', note: '法定相続人を4人として計算した金額です。' },
    ],
    explanation: '基礎控除額は「{{inheritance.base}}+{{inheritance.perHeir}}×法定相続人の数」です。法定相続人の数は、放棄がなかったものとして数えます。',
    steps: ['法定相続人の数：配偶者・長男・長女の3人', '{{inheritance.base}}+{{inheritance.perHeir}}×3人={{inheritance.deduction3}}'],
    termIds: ['inheritance-deduction', 'renunciation'],
  },
]
