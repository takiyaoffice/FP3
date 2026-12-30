import { ChevronDown } from 'lucide-react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { Feedback } from '../components/Feedback'
import { FieldAccuracy } from '../components/FieldAccuracy'
import { BackBar } from '../components/Header'
import { QuestionBody } from '../components/QuestionBody'
import { Bar, Section } from '../components/ui'
import { findQuestion } from '../content'
import { examFormats } from '../content/exam'
import { useStudyData } from '../hooks/useLearningRecord'
import { formatDate } from '../lib/date'
import { mockFieldResults, passed } from '../lib/mock'
import { answerText, quizUrl } from '../lib/quiz'
import { percent } from '../lib/stats'

export function MockResultScreen() {
  const { at } = useParams()
  const { data } = useStudyData()
  const result = data.mockResults.find((r) => String(r.at) === at)
  if (!result) return <Navigate to="/practice/mock" replace />

  const f = examFormats[result.track]
  const wrong = result.items.filter((i) => !i.correct && findQuestion(i.id)).map((i) => i.id)
  const blank = result.items.filter((i) => i.answer === null).length
  const ok = passed(result)
  return (
    <main className="screen">
      <BackBar title={`${f.name}模擬試験の結果`} parent="/practice/mock" />
      <section className="result">
        <p>{formatDate(result.date)}・{Math.max(1, Math.round(result.seconds / 60))}分</p>
        <h2>
          {result.score}
          <small> / {f.fullScore}点</small>
        </h2>
        <Bar value={percent(result.score, f.fullScore)} label="得点" />
        <p className="pass" data-ok={ok}>{ok ? '合格基準に到達しました' : `合格基準の${f.passScore}点まで、あと${f.passScore - result.score}点`}</p>
        <p>
          {f.questions}問中{result.items.length - result.items.filter((i) => !i.correct).length}問正解
          {blank > 0 && `（未回答${blank}問）`}
        </p>
      </section>
      {wrong.length > 0 && (
        <Link className="btn" to={quizUrl({ ids: wrong, title: '模擬試験の復習' })}>
          間違えた{wrong.length}問を復習する
        </Link>
      )}
      <Section title="分野別の成績">
        <FieldAccuracy results={mockFieldResults(result)} />
      </Section>
      <Section title="問題ごとの結果">
        <p className="fine">押すと、問題と解説を確認できます。</p>
        <div className="card review-list">
          {result.items.map((item, i) => {
            const q = findQuestion(item.id)
            if (!q) return null
            return (
              <details key={item.id}>
                <summary>
                  <span className="result-mark" data-correct={item.correct}>{item.correct ? '正解' : item.answer === null ? '未回答' : '不正解'}</span>
                  <span className="review-text">問{i + 1} {q.text}</span>
                  <ChevronDown size={18} aria-hidden />
                </summary>
                <div className="review-body">
                  <QuestionBody question={q} />
                  <p className="fine">あなたの回答：{item.answer === null ? 'なし' : answerText(q, item.answer)}</p>
                  <Feedback question={q} correct={item.correct} />
                </div>
              </details>
            )
          })}
        </div>
      </Section>
    </main>
  )
}
