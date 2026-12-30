import { Link, Navigate, useParams } from 'react-router-dom'
import { BackBar } from '../components/Header'
import { QuestionList } from '../components/QuestionList'
import { Row, SampleNote, Section } from '../components/ui'
import { fieldName, findTerm } from '../content'
import { useLearningRecord } from '../hooks/useLearningRecord'
import { formatDate } from '../lib/date'
import { quizUrl } from '../lib/quiz'

const titles: Record<string, string> = { wrong: '間違えた問題', favorites: 'お気に入り', history: '復習履歴' }

export function RecordListScreen() {
  const { kind = '' } = useParams()
  const { record, today, isSample } = useLearningRecord()
  if (!(kind in titles)) return <Navigate to="/me" replace />

  return (
    <main className="screen">
      <BackBar title={titles[kind]} parent="/me" />
      {isSample && <SampleNote />}
      {kind === 'wrong' && (
        <>
          <Link className="btn" to={quizUrl({ ids: record.wrongQuestions.map((w) => w.questionId), title: '間違えた問題' })}>
            まとめて解き直す
          </Link>
          <QuestionList
            items={record.wrongQuestions.map((w) => ({
              questionId: w.questionId,
              note: w.reviewOn <= today ? '今日が復習日' : `${formatDate(w.reviewOn, false)}に復習`,
            }))}
          />
        </>
      )}
      {kind === 'favorites' && (
        <>
          <Section title="問題">
            <QuestionList items={record.favoriteQuestionIds.map((questionId) => ({ questionId, note: '登録済み' }))} />
          </Section>
          <Section title="用語">
            <div className="card list">
              {record.favoriteTermIds.map((id) => {
                const t = findTerm(id)!
                return <Row key={id} title={t.name} detail={fieldName(t.fieldId)} to={`/glossary/${id}`} />
              })}
            </div>
          </Section>
        </>
      )}
      {kind === 'history' && (
        <QuestionList
          items={record.reviewHistory.map((h) => ({ questionId: h.questionId, note: `${formatDate(h.date, false)} ${h.correct ? '正解' : '不正解'}` }))}
        />
      )}
    </main>
  )
}
