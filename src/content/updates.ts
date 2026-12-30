import type { UpdateEntry } from '../types/content'

/** 教材・問題・制度の変更履歴。新しいものを先頭に追加し、過去の記録は消さない。 */
export const updates: UpdateEntry[] = [
  {
    id: 'u-2026-12-30',
    date: '2026-12-30',
    kind: 'content',
    title: '最初の教材と問題を追加しました',
    body: '6分野の教材を1単元ずつと、学科・実技の問題、用語集を追加しました。',
  },
]
