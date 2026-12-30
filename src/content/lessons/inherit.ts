import type { Lesson } from '../../types/content'

const updatedAt = '2026-12-30'

export const inheritLessons: Lesson[] = [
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
  {
    id: 'inherit-accept', fieldId: 'inherit', title: '相続の承認と放棄', minutes: 7, updatedAt,
    lead: '相続では、財産だけでなく借金も受け継ぎます。だから、断ることもできます。',
    sections: [
      { heading: '選べる期間は3ヵ月', body: '自分のために相続が始まったことを知った時から3ヵ月以内に、限定承認か放棄をするかを決めます。何もしなければ、すべてを受け継ぐ単純承認をしたことになります。' },
      { heading: '放棄した人は最初からいない扱い', body: '相続を放棄すると、初めから相続人でなかったものとみなされます。そのため、放棄した人の子が代わりに相続する代襲相続も起こりません。' },
    ],
    diagram: { kind: 'compare', caption: '相続人が選べる3つの方法です。', items: [
      { name: '単純承認', rows: [['受け継ぐもの', '財産も借金もすべて'], ['手続き', '不要'], ['だれが', '各相続人']], note: '遺産を使ったり処分したりした場合も、単純承認とみなされます。' },
      { name: '限定承認', rows: [['受け継ぐもの', '財産の範囲内で借金も'], ['手続き', '家庭裁判所に申述'], ['だれが', '相続人の全員で']] },
      { name: '相続放棄', rows: [['受け継ぐもの', 'なし'], ['手続き', '家庭裁判所に申述'], ['だれが', '各相続人が単独で']] }] },
    example: { title: '親に多額の借金があったとき', body: '財産が500万円、借金が2,000万円なら、相続すると1,500万円の返済が残ります。放棄をすれば、財産は受け取れませんが借金も引き継ぎません。' },
    examPoints: ['期限は、相続の開始を知った時から3ヵ月以内', '限定承認は相続人全員で、放棄は単独でできる', '放棄した人の子は、代襲相続しない'],
    termIds: ['renunciation', 'limited', 'substitute-heir'], relatedLessonIds: ['inherit-share'], checkQuestionIds: ['g-inherit-1', 'g-inherit-3', 'g-inherit-4', 'g-inherit-5'],
  },
  {
    id: 'inherit-will', fieldId: 'inherit', title: '遺言と遺産分割', minutes: 8, updatedAt,
    lead: '遺言があれば、法定相続分より優先されます。ただし、家族の最低限の取り分は守られます。',
    sections: [
      { heading: '遺言は満15歳から', body: '遺言は満15歳以上で、判断能力があれば作成できます。いつでも書き直すことができ、内容が食い違う部分は、日付の新しい遺言が有効です。' },
      { heading: '遺留分は最低限の取り分', body: '配偶者、子、直系尊属には、遺言によっても奪えない遺留分があります。全体の割合は原則2分の1、相続人が直系尊属だけなら3分の1です。兄弟姉妹にはありません。' },
      { heading: '遺言がなければ話し合う', body: '相続人の全員で遺産分割協議をします。全員が合意すれば、法定相続分と異なる分け方もできます。不動産を取得したら、知った日から{{inheritance.registry}}に相続登記の申請が必要です。' },
    ],
    diagram: { kind: 'compare', caption: '3種類の遺言の違いです。', items: [
      { name: '自筆証書', rows: [['書く人', '遺言者本人'], ['証人', '不要'], ['検認', '必要']], note: '法務局の保管制度を利用した場合は、検認が不要です。' },
      { name: '公正証書', rows: [['書く人', '公証人'], ['証人', '2人以上'], ['検認', '不要']], note: '費用はかかりますが、無効や紛失の心配が少ない方法です。' },
      { name: '秘密証書', rows: [['書く人', '本人（代筆も可）'], ['証人', '2人以上'], ['検認', '必要']], note: '内容を知られずに、遺言があることだけを証明します。' }] },
    example: { title: '「全財産を友人に」という遺言があったとき', body: '遺言自体は有効です。ただし、妻や子は、侵害された遺留分に相当するお金を友人に請求できます。' },
    examPoints: ['公正証書遺言は、証人2人以上が必要で検認は不要', '自筆証書遺言の財産目録は、パソコンで作成できる', '兄弟姉妹に遺留分はない'],
    termIds: ['notary-will', 'legal-reserve'], relatedLessonIds: ['inherit-share', 'inherit-tax'], checkQuestionIds: ['g-inherit-6', 'g-inherit-7', 'g-inherit-8', 'g-inherit-9', 'g-inherit-10'],
  },
  {
    id: 'inherit-tax', fieldId: 'inherit', title: '相続税の計算', minutes: 9, updatedAt,
    lead: '財産が基礎控除を超えたときにだけかかります。計算には決まった順番があります。',
    sections: [
      { heading: '基礎控除を超えなければ0円', body: '基礎控除額は「{{inheritance.base}}+{{inheritance.perHeir}}×法定相続人の数」です。相続を放棄した人も人数に含めます。' },
      { heading: '生命保険金には非課税の枠', body: '相続人が受け取った死亡保険金は、「{{inheritance.insurance}}×法定相続人の数」まで非課税です。墓地や仏壇も非課税です。' },
      { heading: '残された家族を守る特例', body: '配偶者が取得した財産は、{{inheritance.spouse}}か法定相続分のいずれか多い金額まで相続税がかかりません。自宅の土地は、一定の条件を満たせば{{inheritance.landArea}}まで評価額が{{inheritance.landRate}}減額されます。' },
    ],
    diagram: { kind: 'flow', caption: '相続税を計算する順番です。', steps: [
      ['課税価格を合計する', '財産から借金・葬式費用・非課税分を差し引く'], ['基礎控除額を差し引く', '残りが課税遺産総額'], ['法定相続分で分けたと仮定する', '1人ずつ税率をかけ、税額を合計する'], ['実際の取得割合で割り振る', '相続税の総額を各人に分ける'], ['各人の控除を差し引く', '配偶者の税額軽減など']] },
    example: { title: '妻と子2人で財産が4,500万円のとき', body: '法定相続人は3人なので、基礎控除額は{{inheritance.deduction3}}です。財産がこの金額を超えなければ、相続税はかからず、申告も原則として不要です。' },
    examPoints: ['申告と納税の期限は、相続の開始を知った日の翌日から10ヵ月以内', '配偶者の税額軽減で税額が0円になっても、申告は必要', '非課税の枠と基礎控除は、どちらも法定相続人の数で計算する'],
    termIds: ['inheritance-deduction', 'small-land', 'spouse-relief'], relatedLessonIds: ['inherit-gift', 'risk-tax'], checkQuestionIds: ['g-inherit-11', 'g-inherit-12', 'g-inherit-13', 'g-inherit-14', 'j-inherit-3'],
  },
  {
    id: 'inherit-gift', fieldId: 'inherit', title: '贈与税', minutes: 8, updatedAt,
    lead: '生きている人から財産をもらったときの税金です。払うのは、もらった人です。',
    sections: [
      { heading: '贈与は約束で成り立つ', body: '「あげます」「もらいます」という双方の合意で成立します。書面のない贈与は、まだ渡していない部分について、どちらからでも解除できます。' },
      { heading: '課税方法は2つから選べる', body: '通常は、1年ごとに計算する暦年課税です。60歳以上の父母や祖父母から、18歳以上の子や孫への贈与なら、相続時精算課税も選べます。' },
      { heading: '夫婦の間で自宅を贈与するとき', body: '婚姻期間が20年以上の夫婦なら、居住用不動産やその購入資金の贈与について、基礎控除とは別に最高{{gift.spouse}}を控除できます。' },
    ],
    diagram: { kind: 'compare', caption: '贈与税の2つの課税方法です。', items: [
      { name: '暦年課税', rows: [['基礎控除', '年間{{gift.basic}}'], ['特別控除', 'なし'], ['税率', '金額が大きいほど高い'], ['対象者', 'だれでも']], note: '何人からもらっても、基礎控除は合わせて年間{{gift.basic}}です。' },
      { name: '相続時精算課税', rows: [['基礎控除', '年間{{gift.basic}}'], ['特別控除', '累計{{gift.settlement}}'], ['税率', '一律20%'], ['対象者', '原則60歳以上の父母・祖父母から18歳以上の子・孫']], note: '選択すると、同じ贈与者からの贈与は暦年課税に戻せません。' }] },
    example: { title: '父と母から100万円ずつもらったとき', body: '合計200万円から{{gift.basic}}を引いた残りに贈与税がかかります。1人ずつの金額が基礎控除以下でも、合計で判断します。' },
    examPoints: ['基礎控除は、もらった人1人につき年間{{gift.basic}}', '申告期間は、翌年2月1日から3月15日まで', '配偶者控除は、婚姻期間20年以上で同じ配偶者から1回だけ'],
    termIds: ['calendar-gift', 'settlement'], relatedLessonIds: ['inherit-tax'], checkQuestionIds: ['g-inherit-15', 'g-inherit-16', 'g-inherit-17', 'g-inherit-18', 'j-inherit-4'],
  },
]
