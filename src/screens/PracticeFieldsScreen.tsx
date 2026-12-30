import { FieldIcon } from '../components/FieldIcon'
import { BackBar } from '../components/Header'
import { Row } from '../components/ui'
import { fields } from '../content'
import { countQuestions, quizUrl } from '../lib/quiz'

export function PracticeFieldsScreen() {
  return (
    <main className="screen">
      <BackBar title="学科 分野別演習" parent="/practice" />
      <div className="card list">
        {fields.map((f) => (
          <Row
            key={f.id}
            icon={<FieldIcon id={f.id} />}
            title={f.name}
            end={<span className="count">{countQuestions({ track: 'gakka', field: f.id })}問</span>}
            to={quizUrl({ track: 'gakka', field: f.id })}
          />
        ))}
      </div>
    </main>
  )
}
