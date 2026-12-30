import { useEffect, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { AnswerArea } from '../components/AnswerArea'
import { FavoriteButton } from '../components/FavoriteButton'
import { Feedback } from '../components/Feedback'
import { BackBar, useBack } from '../components/Header'
import { Bar, Empty } from '../components/ui'
import { fieldName } from '../content'
import { buildQuiz, isCorrect, jitsugiKindName, type Answer } from '../lib/quiz'
import type { Question } from '../types/content'

export function QuizScreen() {
  const [params] = useSearchParams()
  return <QuizSession key={params.toString()} params={params} />
}

function QuizSession({ params }: { params: URLSearchParams }) {
  const [quiz, setQuiz] = useState(() => buildQuiz(params))
  const [index, setIndex] = useState(0)
  const [answers, setAnswers] = useState<Answer[]>([])
  const feedbackRef = useRef<HTMLDivElement>(null)

  const total = quiz.questions.length
  const q = quiz.questions[index] as Question | undefined
  const answer = answers[index] ?? null

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [index])
  useEffect(() => {
    if (answer !== null) feedbackRef.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
  }, [answer])

  const restart = (questions: Question[]) => {
    setQuiz({ ...quiz, questions })
    setIndex(0)
    setAnswers([])
  }

  if (total === 0)
    return (
      <main className="screen">
        <BackBar title={quiz.title} parent="/practice" close />
        <Empty>この条件の問題はまだありません。</Empty>
      </main>
    )
  if (!q) return <Result title={quiz.title} questions={quiz.questions} answers={answers} onRestart={restart} />

  return (
    <main className="screen has-action focus">
      <BackBar title={quiz.title} parent="/practice" close>
        <FavoriteButton />
      </BackBar>
      <div className="quiz-progress">
        <Bar value={((index + (answer !== null ? 1 : 0)) / total) * 100} label="演習の進み具合" />
        <span className="counter">{index + 1} / {total}</span>
      </div>

      <article key={q.id}>
        <p className="quiz-meta">
          {fieldName(q.fieldId)}
          {q.track === 'jitsugi' && `・${jitsugiKindName[q.kind]}`}
        </p>
        <h2 className="quiz-text">{q.text}</h2>
        {q.material && (
          <div className="material">
            <h3>{q.material.title}</h3>
            <table>
              <tbody>
                {q.material.rows.map(([k, v]) => (
                  <tr key={k}>
                    <th scope="row">{k}</th>
                    <td>{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            {q.material.note && <p>※ {q.material.note}</p>}
          </div>
        )}
        <AnswerArea question={q} answer={answer} onAnswer={(a) => setAnswers([...answers, a])} />
        <div ref={feedbackRef} className="feedback-anchor">
          {answer !== null && <Feedback question={q} correct={isCorrect(q, answer)} />}
        </div>
      </article>

      {answer !== null && (
        <div className="action-bar">
          <button className="btn" onClick={() => setIndex(index + 1)}>
            {index + 1 < total ? '次の問題へ' : '結果を見る'}
          </button>
        </div>
      )}
    </main>
  )
}

function Result({ title, questions, answers, onRestart }: { title: string; questions: Question[]; answers: Answer[]; onRestart: (q: Question[]) => void }) {
  const back = useBack('/practice')
  const wrong = questions.filter((q, i) => !isCorrect(q, answers[i]))
  const correct = questions.length - wrong.length
  return (
    <main className="screen has-action focus">
      <BackBar title={title} parent="/practice" close />
      <section className="result">
        <p>正解数</p>
        <h2>
          {correct}
          <small> / {questions.length}問</small>
        </h2>
        <Bar value={(correct / questions.length) * 100} label="正答率" />
        <p>{wrong.length === 0 ? 'すべて正解です。次の単元に進みましょう。' : 'もう一度解くと、理解が定着します。'}</p>
      </section>
      <ul className="card result-list">
        {questions.map((q, i) => {
          const ok = isCorrect(q, answers[i])
          return (
            <li key={q.id}>
              <span className="result-mark" data-correct={ok}>{ok ? '正解' : '不正解'}</span>
              <span>{q.text}</span>
            </li>
          )
        })}
      </ul>
      <p className="fine">この結果は、まだ学習記録に保存されません（準備中）。</p>
      <div className="action-bar split">
        <button className="btn" data-kind="sub" onClick={back}>
          終了する
        </button>
        <button className="btn" onClick={() => onRestart(wrong.length > 0 ? wrong : questions)}>
          {wrong.length > 0 ? `間違えた${wrong.length}問を解く` : 'もう一度解く'}
        </button>
      </div>
    </main>
  )
}
