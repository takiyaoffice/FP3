import type { Question } from '../../types/content'

const updatedAt = '2026-12-30'

export const gakkaSource: Question[] = [
  {
    id: 'g-life-1', track: 'gakka', fieldId: 'life', format: 'truefalse', answer: true, updatedAt,
    text: '住宅ローンの元利均等返済では、毎回の返済額が一定で、返済が進むにつれて返済額に占める元金の割合が大きくなる。',
    explanation: '元利均等返済は、元金と利息を合わせた返済額が一定です。残高が減ると利息も減るため、その分だけ元金の割合が大きくなります。',
    otherNote: '毎回の「元金」の額が一定なのは元金均等返済です。こちらは返済額が徐々に減っていきます。',
    termIds: ['level-payment'],
    supplement: '借入条件が同じなら、総返済額は元利均等返済のほうが多くなります。',
  },
  {
    id: 'g-life-2', track: 'gakka', fieldId: 'life', format: 'choice', answerIndex: 0, updatedAt,
    text: '現在の元本を一定の利率で複利運用したとき、一定期間後の元利合計額を求めるために、元本に乗じる係数はどれか。',
    choices: [
      { text: '終価係数' },
      { text: '現価係数', note: '将来の目標額から、今必要な元本を求める係数です。向きが反対です。' },
      { text: '年金終価係数', note: '毎年一定額を積み立てたときの、将来の合計額を求める係数です。' },
    ],
    explanation: '「今の元本 → 将来の元利合計」を求めるのは終価係数です。「終わりの価値」と読めば覚えやすくなります。',
    termIds: ['future-value'],
  },
  {
    id: 'g-risk-1', track: 'gakka', fieldId: 'risk', format: 'truefalse', answer: false, updatedAt,
    text: '定期保険は、保険期間中に死亡した場合に死亡保険金が支払われ、満期まで生存した場合には死亡保険金と同額の満期保険金が支払われる。',
    explanation: '定期保険には、満期まで生存しても満期保険金がありません。問題文の内容は養老保険の説明です。',
    otherNote: '「死亡保険金と同額の満期保険金」という表現が出たら、養老保険を思い出しましょう。',
    termIds: ['term-insurance', 'endowment'],
  },
  {
    id: 'g-risk-2', track: 'gakka', fieldId: 'risk', format: 'choice', answerIndex: 0, updatedAt,
    text: '生命保険の保険料は、大数の法則と、保険料等の総額と保険金等の総額が等しくなるように計算する（　）に基づいて算定される。',
    choices: [
      { text: '収支相等の原則' },
      { text: '利得禁止の原則', note: '損害保険で、実際の損害額を超える保険金を受け取ってはならないという原則です。' },
      { text: '適合性の原則', note: '金融商品の勧誘で、顧客の知識・経験・財産状況・目的に照らして不適当な勧誘をしてはならないという原則です。' },
    ],
    explanation: '保険会社の収入（保険料や運用益）と支出（保険金や経費）が等しくなるように保険料を決める考え方が、収支相等の原則です。',
    termIds: ['equivalence'],
  },
  {
    id: 'g-asset-1', track: 'gakka', fieldId: 'asset', format: 'truefalse', answer: false, updatedAt,
    text: '一般に、市場金利が上昇すると、固定利付債券の価格も上昇する。',
    explanation: '市場金利と債券価格は反対に動きます。金利が上がると、利子の低い既存の債券は魅力が下がり、価格は下落します。',
    otherNote: '価格が上昇するのは、市場金利が低下したときです。',
    termIds: ['bond'],
  },
  {
    id: 'g-asset-2', track: 'gakka', fieldId: 'asset', format: 'choice', answerIndex: 1, updatedAt,
    text: '国内銀行に預けた円建ての定期預金は、預金保険制度により、1金融機関ごとに預金者1人あたり元本（　）までとその利息等が保護される。',
    choices: [
      { text: '500万円', note: '制度上の上限より低い金額です。' },
      { text: '{{deposit.limit}}' },
      { text: '3,000万円', note: '制度上の上限より高い金額です。超えた部分は、破綻した金融機関の財産の状況に応じて支払われます。' },
    ],
    explanation: '利息のつく預金などは、合算して元本{{deposit.limit}}までと破綻日までの利息等が保護されます。',
    termIds: ['deposit-insurance'],
    supplement: '当座預金や利息のつかない普通預金などの決済用預金は、全額が保護されます。',
  },
  {
    id: 'g-tax-1', track: 'gakka', fieldId: 'tax', format: 'truefalse', answer: true, updatedAt,
    text: '所得税では、所得をその性質によって10種類に区分し、それぞれの方法で所得の金額を計算する。',
    explanation: '利子・配当・不動産・事業・給与・退職・山林・譲渡・一時・雑の10種類です。性質によって税金を負担する力が異なるため、分けて計算します。',
    otherNote: '「すべての所得を同じ方法で計算する」という記述であれば誤りです。',
    termIds: ['income-deduction'],
  },
  {
    id: 'g-tax-2', track: 'gakka', fieldId: 'tax', format: 'choice', answerIndex: 0, updatedAt,
    text: '個人がアパートの部屋を貸し付けて受け取る家賃は、原則としてどの所得に区分されるか。',
    choices: [
      { text: '不動産所得' },
      { text: '事業所得', note: '貸付けの規模が大きくても、建物の貸付けによる所得は不動産所得です。' },
      { text: '雑所得', note: '他の9種類のどれにも当てはまらない所得です。公的年金などが該当します。' },
    ],
    explanation: '土地や建物の貸付けによる所得は、事業的規模かどうかにかかわらず不動産所得です。',
    termIds: ['real-estate-income'],
  },
  {
    id: 'g-estate-1', track: 'gakka', fieldId: 'estate', format: 'truefalse', answer: false, updatedAt,
    text: '建蔽率とは、建築物の延べ面積の敷地面積に対する割合をいう。',
    explanation: '建蔽率は「建築面積」の敷地面積に対する割合です。延べ面積の割合は容積率です。',
    otherNote: '「延べ面積」は容積率、「建築面積」は建蔽率。この入れ替えに注意しましょう。',
    termIds: ['coverage', 'floor-area-ratio'],
  },
  {
    id: 'g-estate-2', track: 'gakka', fieldId: 'estate', format: 'choice', answerIndex: 2, updatedAt,
    text: '不動産の登記記録において、抵当権に関する事項はどこに記録されるか。',
    choices: [
      { text: '表題部', note: '所在、地番、地目、地積など、不動産の物理的な状況が記録されます。' },
      { text: '権利部 甲区', note: '所有権に関する事項が記録されます。' },
      { text: '権利部 乙区' },
    ],
    explanation: '抵当権や賃借権など、所有権以外の権利は権利部の乙区に記録されます。',
    termIds: ['registry', 'mortgage'],
  },
  {
    id: 'g-inherit-1', track: 'gakka', fieldId: 'inherit', format: 'truefalse', answer: true, updatedAt,
    text: '相続の放棄をする場合は、原則として、自己のために相続の開始があったことを知った時から3ヵ月以内に、家庭裁判所に申述しなければならない。',
    explanation: '3ヵ月の間に、相続するか放棄するかを決めます。放棄は、各相続人が単独で行うことができます。',
    otherNote: '相続人全員が共同で行う必要があるのは、限定承認です。',
    termIds: ['renunciation'],
  },
  {
    id: 'g-inherit-2', track: 'gakka', fieldId: 'inherit', format: 'choice', answerIndex: 2, updatedAt,
    text: '相続人が配偶者と子2人である場合、子1人あたりの法定相続分はいくらか。',
    choices: [
      { text: '2分の1', note: '子全員を合わせた割合です。2人で等分する必要があります。' },
      { text: '3分の1', note: '3人で均等に分けるのではありません。先に配偶者と子で2分の1ずつに分けます。' },
      { text: '4分の1' },
    ],
    explanation: '配偶者と子の法定相続分は2分の1ずつ。子は2人なので、1/2 × 1/2 = 1/4 です。',
    termIds: ['legal-share'],
  },
]
