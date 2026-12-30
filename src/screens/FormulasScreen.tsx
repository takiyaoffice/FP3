import { ChevronDown } from 'lucide-react'
import { Link } from 'react-router-dom'
import { BackBar } from '../components/Header'
import { Section } from '../components/ui'
import { fields, formulas } from '../content'
import { quizUrl } from '../lib/quiz'

export function FormulasScreen() {
  return (
    <main className="screen">
      <BackBar title="重要公式一覧" parent="/practice" />
      <p className="lead">押すと、使い方と計算の手順を確認できます。</p>
      {fields.map((f) => (
        <Section key={f.id} title={f.name}>
          <div className="card review-list">
            {formulas.filter((x) => x.fieldId === f.id).map((x) => (
              <details key={x.id}>
                <summary>
                  <span className="formula">
                    <b>{x.name}</b>
                    <span>{x.formula}</span>
                  </span>
                  <ChevronDown size={18} aria-hidden />
                </summary>
                <div className="review-body">
                  <p>{x.use}</p>
                  <ol className="steps">
                    {x.steps.map((s) => <li key={s}>{s}</li>)}
                  </ol>
                  <Link className="btn" data-kind="sub" to={quizUrl({ ids: x.questionIds, title: x.name })}>
                    練習問題を解く（{x.questionIds.length}問）
                  </Link>
                </div>
              </details>
            ))}
          </div>
        </Section>
      ))}
    </main>
  )
}
