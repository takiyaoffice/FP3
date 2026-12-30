import { Link, Navigate, useParams } from 'react-router-dom'
import { BackBar } from '../components/Header'
import { QuestionList } from '../components/QuestionList'
import { Empty, Row, Section } from '../components/ui'
import { fieldName, findQuestion, findTerm } from '../content'
import { useLearningRecord } from '../hooks/useLearningRecord'
import { formatDate } from '../lib/date'
import { quizUrl } from '../lib/quiz'

const titles: Record<string, string> = { wrong: '間違えた問題', favorites: 'お気に入り', history: '復習履歴' }

export function RecordListScreen() {
  const { kind = '' } = useParams()
  const { record, data, today } = useLearningRecord()
  if (!(kind in titles)) return <Navigate to="/me" replace />

  const favoriteQuestions = data.favoriteQuestionIds.filter(findQuestion)
  const favoriteTerms = data.favoriteTermIds.flatMap((id) => findTerm(id) ?? [])

  return (
    <main className="screen">
      <BackBar title={titles[kind]} parent="/me" />
      {kind === 'wrong' &&
        (record.wrongQuestions.length === 0 ? (
          <Empty>間違えた問題は、自動でここに保存されます。</Empty>
        ) : (
          <>
            <p className="lead">1日後、3日後、7日後の復習で続けて正解すると、この一覧から外れます。</p>
            <Link className="btn" to={quizUrl({ ids: record.wrongQuestions.map((w) => w.questionId), title: '間違えた問題' })}>
              まとめて解き直す（{record.wrongQuestions.length}問）
            </Link>
            <QuestionList
              items={record.wrongQuestions.map((w) => ({
                questionId: w.questionId,
                note: w.reviewOn <= today ? '復習のタイミング' : `${formatDate(w.reviewOn, false)}に復習`,
              }))}
            />
          </>
        ))}
      {kind === 'favorites' &&
        (favoriteQuestions.length + favoriteTerms.length === 0 ? (
          <Empty>問題や用語の画面で星を押すと、ここに追加されます。</Empty>
        ) : (
          <>
            {favoriteQuestions.length > 0 && (
              <Section title="問題">
                <Link className="btn" to={quizUrl({ ids: favoriteQuestions, title: 'お気に入り' })}>
                  まとめて解く（{favoriteQuestions.length}問）
                </Link>
                <QuestionList items={favoriteQuestions.map((questionId) => ({ questionId }))} />
              </Section>
            )}
            {favoriteTerms.length > 0 && (
              <Section title="用語">
                <div className="card list">
                  {favoriteTerms.map((t) => (
                    <Row key={t.id} title={t.name} detail={fieldName(t.fieldId)} to={`/glossary/${t.id}`} />
                  ))}
                </div>
              </Section>
            )}
          </>
        ))}
      {kind === 'history' &&
        (record.reviewHistory.length === 0 ? (
          <Empty>間違えた問題を解き直すと、ここに記録されます。</Empty>
        ) : (
          <QuestionList
            items={record.reviewHistory.slice(0, 100).map((h) => ({ questionId: h.questionId, note: `${formatDate(h.date, false)} ${h.correct ? '正解' : '不正解'}` }))}
          />
        ))}
    </main>
  )
}
