import { fieldName, findQuestion } from '../content'
import { quizUrl } from '../lib/quiz'
import { Row } from './ui'

export function QuestionList({ items }: { items: { questionId: string; note?: string }[] }) {
  return (
    <div className="card list">
      {items.map(({ questionId, note }, i) => {
        const q = findQuestion(questionId)
        if (!q) return null
        return (
          <Row
            key={`${questionId}-${i}`}
            title={q.text}
            detail={`${q.track === 'gakka' ? '学科' : '実技'}・${fieldName(q.fieldId)}${note ? `・${note}` : ''}`}
            to={quizUrl({ ids: [q.id], title: '1問演習' })}
          />
        )
      })}
    </div>
  )
}
