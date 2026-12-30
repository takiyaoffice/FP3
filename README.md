# FP3級 合格ノート

FP3級（学科・日本FP協会「資産設計提案業務」）の試験対策をする、スマートフォン向けWebアプリです。

## 使い方

```sh
npm install
npm run dev      # 開発サーバー
npm test         # コンテンツの整合性とロジックのテスト
npm run build    # dist/ に出力（静的ホスティングにそのまま置ける）
```

## 構成

| 場所 | 役割 |
|---|---|
| `src/content/` | 教材・問題・用語・制度データ。画面は `content/index.ts` だけを参照する |
| `src/sample/` | **架空の学習記録（ダミー）**。記録機能ができたら削除する |
| `src/hooks/useLearningRecord.ts` | 学習記録の唯一の入口。保存機能はここに差し込む |
| `src/lib/` | 出題・正誤判定・集計などの純粋関数 |
| `src/components/` `src/screens/` | 部品と画面 |

## 制度改正への対応

1. 金額などの制度の値は `src/content/regulations.ts` だけを変更する。本文には数値を書かず `{{inheritance.base}}` のように参照する
2. 法令基準日は `src/content/exam.ts` で変更する
3. `src/content/updates.ts` の先頭に履歴を追加する（過去の記録は消さない）

## 教材・問題の追加

- 分野ごとに `src/content/lessons/` と `src/content/questions/` へ追加する。問題は `build.ts` の補助関数で短く書ける
- 正解の選択肢は文だけ、不正解の選択肢は `[文, 解説]` で書く
- 図解は `flow` `compare` `timeline` `layers` の4種類なら、データを書くだけで作れる
- `npm test` で、参照切れ・解説の抜け・正解位置の偏りを検出する
- `regulations.ts` の `verified: false` は、出典ページとの照合が済んでいない値。公開前に必ず確認する

教材と問題はオリジナルの初稿です。公開前に、有資格者による内容の確認が必要です。

## 開発状況

- [x] STEP 1 5画面のUI、画面遷移、サンプルデータでの表示
- [x] STEP 2 教材30単元、学科・実技の問題、用語集、制度データの一元管理
- [ ] STEP 3 学習記録の保存、復習、お気に入り、学習計画
- [ ] STEP 4 模擬試験、成績分析
- [ ] STEP 5 実機での品質確認
