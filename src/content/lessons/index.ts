import type { Lesson } from '../../types/content'

export const lessonSource: Lesson[] = [
  {
    id: 'life-coefficients',
    fieldId: 'life',
    title: '6つの係数',
    minutes: 8,
    lead: '「毎年いくら積み立てれば目標に届く？」に、かけ算1回で答えるための道具です。',
    sections: [
      {
        heading: '係数は「換算レート」',
        body: 'お金は利息がつくため、今の100万円と10年後の100万円は同じ価値ではありません。係数は、今のお金と将来のお金を換算するための数字です。',
      },
      {
        heading: '3組のペアで覚える',
        body: '6つの係数は、行きと帰りの関係にある3組に分かれます。「何を知っていて、何を知りたいか」を整理すれば、使う係数は1つに決まります。',
      },
    ],
    diagram: { id: 'coefficients', caption: '場面を切り替えて、矢印の向きと係数の名前を確かめましょう。' },
    example: {
      title: '10年後に車を買いたいとき',
      body: '目標額が決まっていて、毎年の積立額を知りたい場面です。「将来の合計 → 毎年の積立額」なので、目標額に減債基金係数をかけます。',
    },
    examPoints: [
      '計算はすべて「知っている金額 × 係数」。割り算は使わない',
      '「毎年いくら積み立てるか」は減債基金係数',
      '「毎年いくら受け取れるか」は資本回収係数',
    ],
    termIds: ['future-value', 'cash-flow-table'],
    relatedLessonIds: ['asset-bond-price'],
    checkQuestionIds: ['g-life-2', 'j-life-2'],
    updatedAt: '2026-12-30',
  },
  {
    id: 'risk-insurance-types',
    fieldId: 'risk',
    title: '生命保険の3つの基本型',
    minutes: 7,
    lead: '定期・終身・養老。違いは「いつまで守られるか」と「お金が戻るか」の2つだけです。',
    sections: [
      {
        heading: '死亡保障と貯蓄',
        body: '生命保険には、亡くなったときに備える「保障」と、解約や満期でお金が戻る「貯蓄」の2つの面があります。貯蓄の面が大きいほど、同じ保険金額でも保険料は高くなります。',
      },
      {
        heading: '掛け捨ては損なのか',
        body: '定期保険は基本的に満期保険金がありませんが、その分だけ保険料を抑えて大きな保障を用意できます。必要な期間がはっきりしている備えに向いています。',
      },
    ],
    diagram: { id: 'insurance-types', caption: '緑の面が死亡保障、線が解約返戻金の増え方のイメージです。' },
    example: {
      title: '子どもが独立するまで備えたいとき',
      body: '小さな子どもがいる家庭では、独立までの期間に大きな保障が必要です。期間を区切って備えるなら、保険料を抑えられる定期保険が候補になります。',
    },
    examPoints: [
      '定期保険には満期保険金がない',
      '終身保険は保障が一生涯続き、解約返戻金がある',
      '養老保険は、満期保険金と死亡保険金が同額',
    ],
    termIds: ['term-insurance', 'whole-life', 'endowment'],
    relatedLessonIds: ['inherit-share'],
    checkQuestionIds: ['g-risk-1', 'g-risk-2'],
    updatedAt: '2026-12-30',
  },
  {
    id: 'asset-bond-price',
    fieldId: 'asset',
    title: '金利と債券価格',
    minutes: 6,
    lead: '金利が上がると、すでにある債券の価格は下がります。シーソーの関係です。',
    sections: [
      {
        heading: '債券は「お金を貸した証明書」',
        body: '国や会社にお金を貸し、定期的に利子を受け取り、満期に額面金額を返してもらうのが債券です。固定利付債では、受け取る利子の額は発行時に決まっています。',
      },
      {
        heading: 'なぜ価格が動くのか',
        body: '市場の金利が上がると、これから発行される債券のほうが利子が多くなります。利子の少ない今までの債券は、値段を下げないと買ってもらえません。金利が下がれば、その逆が起こります。',
      },
    ],
    diagram: { id: 'bond-seesaw', caption: 'ボタンを押して、金利と価格の動きを確かめましょう。' },
    example: {
      title: '利率1%の債券を持っているとき',
      body: '新しく利率2%の債券が発行されると、1%の債券をわざわざ同じ値段で買う人はいません。満期前に売るなら、値下げが必要になります。',
    },
    examPoints: [
      '市場金利の上昇 → 債券価格は下落、利回りは上昇',
      '市場金利の低下 → 債券価格は上昇、利回りは低下',
      '他の条件が同じなら、残存期間が長い債券ほど価格の変動が大きい',
    ],
    termIds: ['bond', 'diversification'],
    relatedLessonIds: ['life-coefficients'],
    checkQuestionIds: ['g-asset-1', 'g-asset-2'],
    updatedAt: '2026-12-30',
  },
  {
    id: 'tax-income-flow',
    fieldId: 'tax',
    title: '所得税が決まるまで',
    minutes: 8,
    lead: '収入にそのまま税金がかかるわけではありません。順に引き算していくのが所得税です。',
    sections: [
      {
        heading: '収入と所得は違う',
        body: '収入は入ってきたお金の総額、所得はそこから必要経費などを引いた「もうけ」です。所得税は、所得をもとに計算します。',
      },
      {
        heading: '控除は2回登場する',
        body: '税率をかける前に引くのが所得控除、税率をかけたあとの税額から引くのが税額控除です。税額控除は、控除額がそのまま税金を減らします。',
      },
    ],
    diagram: { id: 'tax-flow', caption: '上から順に金額が小さくなっていきます。棒の長さはイメージです。' },
    example: {
      title: '会社員の給与明細で考えると',
      body: '会社員には、必要経費の代わりに給与所得控除があります。さらに家族の状況や保険料に応じた所得控除を引いて、税率をかける金額が決まります。',
    },
    examPoints: [
      '所得税は、1月1日から12月31日までの所得に課税される',
      '所得は10種類に分けて計算する',
      '所得控除は税率をかける前、税額控除はかけたあと',
    ],
    termIds: ['income-deduction', 'tax-credit', 'real-estate-income'],
    relatedLessonIds: ['estate-coverage'],
    checkQuestionIds: ['g-tax-1', 'g-tax-2'],
    updatedAt: '2026-12-30',
  },
  {
    id: 'estate-coverage',
    fieldId: 'estate',
    title: '建蔽率と容積率',
    minutes: 7,
    lead: '建蔽率は「広がり」、容積率は「ボリューム」。土地に建てられる大きさの上限です。',
    sections: [
      {
        heading: '建蔽率は真上から見る',
        body: '建築面積が敷地面積に占める割合です。敷地いっぱいに建てると、火災の延焼や日当たりの問題が起こるため、地域ごとに上限が決められています。',
      },
      {
        heading: '容積率は全部の階を足す',
        body: '各階の床面積を合計した延べ面積の、敷地面積に対する割合です。同じ建築面積でも、階を重ねるほど容積率は大きくなります。',
      },
    ],
    diagram: { id: 'coverage-ratio', caption: '建物の広さと階数を変えて、2つの割合の動きを比べましょう。' },
    example: {
      title: '200㎡の土地に家を建てるとき',
      body: '建蔽率の上限が60%なら、建築面積は200㎡×60%=120㎡まで。残りの80㎡は庭や駐車場になります。',
    },
    examPoints: [
      '建蔽率 = 建築面積 ÷ 敷地面積',
      '容積率 = 延べ面積 ÷ 敷地面積',
      '前面道路の幅員が12m未満のときは、容積率がさらに制限されることがある',
    ],
    termIds: ['coverage', 'floor-area-ratio'],
    relatedLessonIds: ['tax-income-flow'],
    checkQuestionIds: ['g-estate-1', 'j-estate-1'],
    updatedAt: '2026-12-30',
  },
  {
    id: 'inherit-share',
    fieldId: 'inherit',
    title: '相続人と法定相続分',
    minutes: 8,
    lead: '配偶者は常に相続人。一緒に相続する人によって、分け方の目安が変わります。',
    sections: [
      {
        heading: '相続人には順位がある',
        body: '配偶者のほかは、第1順位が子、第2順位が父母などの直系尊属、第3順位が兄弟姉妹です。上の順位の人が1人でもいれば、下の順位の人は相続人になりません。',
      },
      {
        heading: '同じ立場の人は等分する',
        body: '子が2人いれば、子の取り分を2人で等しく分けます。なお、法定相続分は目安で、相続人全員が合意すれば異なる割合で分けることもできます。',
      },
    ],
    diagram: { id: 'legal-share', caption: '家族の組み合わせを切り替えて、割合の変化を見ましょう。' },
    example: {
      title: '夫が亡くなり、妻と子2人が残されたとき',
      body: '妻が2分の1、子は残りの2分の1を2人で分けるので4分の1ずつ。夫の両親が健在でも、子がいるため相続人にはなりません。',
    },
    examPoints: [
      '配偶者と子は、1/2と1/2',
      '配偶者と直系尊属は、2/3と1/3',
      '配偶者と兄弟姉妹は、3/4と1/4',
    ],
    termIds: ['legal-share', 'substitute-heir', 'renunciation'],
    relatedLessonIds: ['risk-insurance-types'],
    checkQuestionIds: ['g-inherit-2', 'j-inherit-1'],
    updatedAt: '2026-12-30',
  },
]
