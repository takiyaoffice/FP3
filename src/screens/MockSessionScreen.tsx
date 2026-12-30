import { Flag, LayoutGrid, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import { AnswerArea } from '../components/AnswerArea'
import { QuestionBody } from '../components/QuestionBody'
import { findQuestion } from '../content'
import { examFormats } from '../content/exam'
import { useStudyTimer } from '../hooks/useStudyTimer'
import { today } from '../lib/date'
import { applyMock, gradeMock, loadMock, saveMock, type MockSession } from '../lib/mock'
import { updateData } from '../lib/store'

const clock = (ms: number) => {
  const s = Math.max(0, Math.ceil(ms / 1000))
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
}

export function MockSessionScreen() {
  // 端末に保存できない場合でも受けられるよう、開始直後の状態は画面遷移で受け取る
  const passed = useLocation().state as MockSession | null
  const [initial] = useState(() => loadMock() ?? passed)
  return initial ? <Exam initial={initial} /> : <Navigate to="/practice/mock" replace />
}

function Exam({ initial }: { initial: MockSession }) {
  const navigate = useNavigate()
  const [s, setS] = useState(initial)
  const [now, setNow] = useState(Date.now)
  const [overview, setOverview] = useState(false)
  const graded = useRef(false)
  useStudyTimer()

  const total = s.ids.length
  const q = findQuestion(s.ids[s.index])!
  const left = s.endsAt - now
  const unanswered = s.answers.filter((a) => a === null).length

  const change = (next: Partial<MockSession>) => {
    if (graded.current) return
    const merged = { ...s, ...next }
    setS(merged)
    saveMock(merged)
  }
  const move = (index: number) => {
    change({ index })
    setOverview(false)
  }
  const grade = () => {
    if (graded.current) return
    graded.current = true
    const result = gradeMock(s, Date.now(), today())
    updateData((d, t) => applyMock(d, result, t))
    saveMock(null)
    navigate(`/me/mock/${result.at}`, { replace: true })
  }

  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 500)
    return () => window.clearInterval(timer)
  }, [])
  useEffect(() => {
    if (left <= 0) grade()
  })
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [s.index, overview])

  const at = <T,>(list: T[], value: T) => list.map((x, i) => (i === s.index ? value : x))

  return (
    <main className="screen has-action focus">
      <header className="back-bar exam-bar">
        <button className="icon-btn" onClick={() => navigate('/practice/mock', { replace: true })} aria-label="中断して閉じる">
          <X size={24} aria-hidden />
        </button>
        <h1 role="timer" data-low={left < 300_000}>
          <small>残り</small>
          {clock(left)}
        </h1>
        <div className="back-bar-end">
          <button className="icon-btn" aria-label="回答の一覧" aria-pressed={overview} onClick={() => setOverview(!overview)}>
            <LayoutGrid size={22} aria-hidden />
          </button>
        </div>
      </header>

      {overview ? (
        <>
          <h2 className="exam-title">回答の一覧</h2>
          <p className="lead">{unanswered > 0 ? `未回答が${unanswered}問あります。` : 'すべての問題に回答しました。'}番号を押すと、その問題に移動します。</p>
          <ol className="exam-grid">
            {s.ids.map((id, i) => (
              <li key={id}>
                <button
                  data-answered={s.answers[i] !== null}
                  aria-label={`問${i + 1} ${s.answers[i] !== null ? '回答済み' : '未回答'}${s.flags[i] ? ' 見直す' : ''}`}
                  onClick={() => move(i)}
                >
                  {i + 1}
                  {s.flags[i] && <Flag size={12} fill="currentColor" aria-hidden />}
                </button>
              </li>
            ))}
          </ol>
          <p className="exam-legend">
            <span data-answered="true">回答済み</span>
            <span>未回答</span>
            <span className="flag"><Flag size={12} fill="currentColor" aria-hidden />見直す</span>
          </p>
          <div className="action-bar split">
            <button className="btn" data-kind="sub" onClick={() => setOverview(false)}>問題に戻る</button>
            <button className="btn" onClick={grade}>{unanswered > 0 ? '未回答のまま採点' : '採点する'}</button>
          </div>
        </>
      ) : (
        <>
          <div className="exam-head">
            <p>{examFormats[s.track].name} 問{s.index + 1}<small> / {total}</small></p>
            <button className="exam-flag" aria-pressed={s.flags[s.index]} onClick={() => change({ flags: at(s.flags, !s.flags[s.index]) })}>
              <Flag size={16} fill={s.flags[s.index] ? 'currentColor' : 'none'} aria-hidden />
              あとで見直す
            </button>
          </div>
          <article key={q.id}>
            <QuestionBody question={q} />
            <AnswerArea exam question={q} answer={s.answers[s.index]} onAnswer={(a) => change({ answers: at(s.answers, a) })} />
          </article>
          <div className="action-bar split">
            <button className="btn" data-kind="sub" disabled={s.index === 0} onClick={() => move(s.index - 1)}>前へ</button>
            {s.index + 1 < total ? (
              <button className="btn" onClick={() => move(s.index + 1)}>次へ</button>
            ) : (
              <button className="btn" onClick={() => setOverview(true)}>回答を確認する</button>
            )}
          </div>
        </>
      )}
    </main>
  )
}
