import { percent } from '../lib/stats'
import type { LearningRecord } from '../types/learning'
import { Bar } from './ui'

/** 学科と実技の進捗率 */
export function TrackProgress({ progress }: { progress: LearningRecord['trackProgress'] }) {
  return (
    <div className="track-bars">
      {(['gakka', 'jitsugi'] as const).map((track) => {
        const { done, total } = progress[track]
        const name = track === 'gakka' ? '学科' : '実技'
        return (
          <div key={track}>
            <p>
              <span>{name}</span>
              <span>
                {done} / {total}問<b>{percent(done, total)}%</b>
              </span>
            </p>
            <Bar value={percent(done, total)} label={`${name}の進捗率`} />
          </div>
        )
      })}
    </div>
  )
}
