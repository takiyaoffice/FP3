import { fields } from '../content'
import { fieldStat } from '../lib/stats'
import { quizUrl } from '../lib/quiz'
import type { LearningRecord } from '../types/learning'
import { Link } from 'react-router-dom'
import { Bar, WeakTag } from './ui'

export function FieldAccuracy({ results }: { results: LearningRecord['fieldResults'] }) {
  return (
    <ul className="card accuracy">
      {fields.map((f) => {
        const { answered, rate, weak } = fieldStat(results[f.id])
        return (
          <li key={f.id}>
            <Link to={quizUrl({ field: f.id, limit: 10 })} aria-label={`${f.name} 正答率 ${rate ?? 0}% 問題を解く`}>
              <span className="accuracy-head">
                <span>{f.shortName}</span>
                {weak && <WeakTag />}
                <span className="accuracy-num">
                  <small>{answered}問中</small>
                  <b>{rate === null ? '—' : `${rate}%`}</b>
                </span>
              </span>
              <Bar value={rate ?? 0} tone={weak ? 'weak' : undefined} label={`${f.shortName}の正答率`} />
            </Link>
          </li>
        )
      })}
    </ul>
  )
}
