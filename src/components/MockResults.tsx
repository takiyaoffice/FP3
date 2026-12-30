import { ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { examFormats } from '../content/exam'
import { formatDate } from '../lib/date'
import { passed } from '../lib/mock'
import { percent } from '../lib/stats'
import type { MockResult } from '../types/learning'
import { Bar } from './ui'

export function MockResults({ results }: { results: MockResult[] }) {
  return (
    <ul className="card mock-results">
      {results.map((m) => {
        const f = examFormats[m.track]
        return (
          <li key={m.at}>
            <Link to={`/me/mock/${m.at}`}>
              <p>
                <span>{f.name}<small>{formatDate(m.date)}</small></span>
                <b>{m.score}<small> / {f.fullScore}点</small></b>
              </p>
              <Bar value={percent(m.score, f.fullScore)} label={`${f.name}の得点`} />
              <p className="row-detail">
                {passed(m) ? '合格基準に到達' : `合格基準の${f.passScore}点まで、あと${f.passScore - m.score}点`}
                <ChevronRight size={16} aria-hidden />
              </p>
            </Link>
          </li>
        )
      })}
    </ul>
  )
}
