# FP3級 合格ノート

FP3級（学科・日本FP協会「資産設計提案業務」）の試験対策をする、スマートフォン向けWebアプリです。


## 使い方

```sh
npm install
npm run dev      # 開発サーバー
npm test         # コンテンツの整合性とロジックのテスト
npm run build    # dist/ に出力（静的ホスティングにそのまま置ける）
```

## 公開

`main` にプッシュすると、テストに合格した場合だけ GitHub Pages（https://takiyaoffice.github.io/FP3/ ）に自動で公開される（`.github/workflows/deploy.yml`）。

## 構成

| 場所 | 役割 |
|---|---|
| `src/content/` | 教材・問題・用語・制度データ。画面は `content/index.ts` だけを参照する |
| `src/hooks/useLearningRecord.ts` | 画面から学習記録を読む入口。変更は `src/lib/store.ts` の `updateData` で行う |
| `src/lib/` | 出題・正誤判定・集計などの純粋関数 |
| `src/components/` `src/screens/` | 部品と画面 |

## 学習記録の保存

- 端末の localStorage に保存する（`lib/persist.ts`）。サーバーには送らない。日付が変わって最初に開いたときに前回までの控えを取り、本体が壊れたら控えから戻す
- 保存する形（`types/learning.ts` の `StudyData`）を変えるときは、`version` を上げて `parseData` に移行処理を足す。**問題・単元・用語のIDは記録と結び付いているため、変更しない**
- 復習は1日後・3日後・7日後。復習日に正解すると次の間隔へ進み、3回で一覧から外れる（`lib/progress.ts`）
- 学習計画は、試験日までの約半分で教材を終え、最後の2割（最長14日）を仕上げにあてる（`lib/plan.ts`）

## 模擬試験

- 学科は正誤30問・三択30問、実技は三択20問を、分野が偏らないように選ぶ（`lib/mock.ts`）。直前の回に出た問題は後回しにする
- 残り時間は終了時刻で管理するため、画面を閉じても進む。時間が来たら自動で採点する
- 問題数・制限時間・合格基準は `src/content/exam.ts` にある

## 制度改正への対応

1. 金額などの制度の値は `src/content/regulations.ts` だけを変更する。本文には数値を書かず `{{inheritance.base}}` のように参照する
2. 法令基準日は `src/content/exam.ts` で変更する
3. `src/content/updates.ts` の先頭に履歴を追加する（過去の記録は消さない）

## 教材・問題の追加

- 分野ごとに `src/content/lessons/` と `src/content/questions/` へ追加する。問題は `build.ts` の補助関数で短く書ける
- 単元ごとの練習問題は `questions/drills/` に置く。`lessonId` で単元と結び付き、単元の練習と「つまずいている単元」の分析に使われる
- 正解の選択肢は文だけ、不正解の選択肢は `[文, 解説]` で書く
- 図解は `flow` `compare` `timeline` `layers` の4種類なら、データを書くだけで作れる
- `npm test` で、参照切れ・解説の抜け・正解位置の偏りを検出する
- `regulations.ts` の `verified: false` は、出典ページとの照合が済んでいない値。公開前に必ず確認する

教材と問題はオリジナルの初稿です。公開前に、有資格者による内容の確認が必要です。

## 開発状況

- [x] STEP 1 5画面のUI、画面遷移
- [x] STEP 2 教材30単元、学科・実技の問題、用語集、制度データの一元管理
- [x] STEP 3 学習記録の保存、復習、お気に入り、学習計画
- [x] STEP 4 模擬試験、成績分析、重要公式一覧
- [ ] STEP 5 品質確認（ブラウザでの自動確認は実施済み、実機での確認は未実施）
