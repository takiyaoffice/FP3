import { useEffect, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { AnswerArea } from '../components/AnswerArea'
import { FavoriteButton } from '../components/FavoriteButton'
import { Feedback } from '../components/Feedback'
import { BackBar, useBack } from '../components/Header'
import { Bar, Empty } from '../components/ui'
import { fieldName, findQuestion } from '../content'
import { buildQuiz, isCorrect, jitsugiKindName, type Answer } from '../lib/quiz'
import { useStudyTimer } from '../hooks/useStudyTimer'
import { completeLesson, recordAnswer } from '../lib/progress'
import { loadSession, saveSession } from '../lib/session'
import { updateData } from '../lib/store'
import type { Question } from '../types/content'

export function QuizScreen() {
  const [params] = useSearchParams()
  return <QuizSession key={params.toString()} params={params} />
}

/** 再開なら保存した演習を、そうでなければ条件に合う新しい演習を用意する */
function start(params: URLSearchParams) {
  const saved = params.has('resume') ? loadSession() : null
  if (saved) {
    const questions = saved.ids.map(findQuestion)
    // 教材の更新で問題が減っていたら、回答との対応が崩れるため再開しない
    if (questions.every((q) => q !== undefined)) return { title: saved.title, questions, answers: saved.answers, lessonId: saved.lessonId }
  }
  return { ...buildQuiz(params), answers: [] as Answer[], lessonId: params.get('lesson') }
}

function QuizSession({ params }: { params: URLSearchParams }) {
  const [initial] = useState(() => start(params))
  const [quiz, setQuiz] = useState({ title: initial.title, questions: initial.questions })
  const [index, setIndex] = useState(initial.answers.length)
  const [answers, setAnswers] = useState<Answer[]>(initial.answers)
  // 用語クイズは毎回作る問題なので、問題ごとの記録や再開の対象にしない
  const isTermQuiz = params.get('source') === 'terms'
  useStudyTimer()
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

  const submit = (a: Answer) => {
    if (!q || answer !== null) return
    const next = [...answers, a]
    setAnswers(next)
    if (isTermQuiz) return
    const finished = next.length === total
    updateData((d, today) => {
      const recorded = recordAnswer(d, q.id, isCorrect(q, a), today)
      return finished && initial.lessonId ? completeLesson(recorded, initial.lessonId, today) : recorded
    })
    saveSession(finished ? null : { title: quiz.title, ids: quiz.questions.map((x) => x.id), answers: next, lessonId: initial.lessonId })
  }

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
  if (!q) return <Result title={quiz.title} questions={quiz.questions} answers={answers} lessonDone={initial.lessonId !== null} isTermQuiz={isTermQuiz} onRestart={restart} />

  return (
    <main className="screen has-action focus">
      <BackBar title={quiz.title} parent="/practice" close>
        {!isTermQuiz && <FavoriteButton kind="question" id={q.id} />}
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
        <AnswerArea question={q} answer={answer} onAnswer={submit} />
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

function Result({ title, questions, answers, lessonDone, isTermQuiz, onRestart }: { isTermQuiz: boolean; title: string; questions: Question[]; answers: Answer[]; lessonDone: boolean; onRestart: (q: Question[]) => void }) {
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
        <p>{lessonDone && 'この単元を完了しました。'}
          {wrong.length === 0 ? 'すべて正解です。' : '解説を読み直して、もう一度解いてみましょう。'}</p>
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
      {wrong.length > 0 && !isTermQuiz && <p className="fine">間違えた問題は「復習する」に保存しました。</p>}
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
