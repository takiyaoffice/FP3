import type { Track } from '../types/content'

/**
 * 試験の形式。日本FP協会「2級・3級FP技能検定 試験要綱」（2026-07-01版）で確認。
 * https://www.jafp.or.jp/exam/outline/3fp.shtml
 */
export const examFormats: Record<
  Track,
  { name: string; questions: number; minutes: number; fullScore: number; passScore: number }
> = {
  gakka: { name: '学科', questions: 60, minutes: 90, fullScore: 60, passScore: 36 },
  jitsugi: { name: '実技', questions: 20, minutes: 60, fullScore: 100, passScore: 60 },
}

/** 教材が準拠する法令基準日。2026年6月以降、2027年5月までの試験に適用される。 */
export const lawBaseDate = '2026-04-01'
export const lawBasePeriod = '2026年6月〜2027年5月の試験'
