import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import { FieldIcon } from '../components/FieldIcon'
import { PageTitle } from '../components/Header'
import { fields } from '../content'
import { countQuestions } from '../lib/quiz'

export function LearnScreen() {
  return (
    <main className="screen">
      <PageTitle title="教材" />
      <p className="lead">6つの分野を、図解と身近な例で基礎から学びます。</p>
      <div className="stack">
        {fields.map((f, i) => {
          return (
            <Link key={f.id} to={`/learn/${f.id}`} className="card field-card">
              <FieldIcon id={f.id} />
              <span className="row-main">
                <span className="field-no">分野{i + 1}</span>
                <span className="field-name">{f.name}</span>
                <span className="row-detail">{f.summary}</span>
                <span className="field-units">
                  全{f.units.length}単元・問題{countQuestions({ field: f.id })}問
                </span>
              </span>
              <ChevronRight size={18} className="row-chevron" aria-hidden />
            </Link>
          )
        })}
      </div>
    </main>
  )
}
