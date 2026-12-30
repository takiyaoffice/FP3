import { Check, Circle, X } from 'lucide-react'
import { useState } from 'react'
import { parseNumber, type Answer } from '../lib/quiz'
import type { Question } from '../types/content'

interface Props {
  question: Question
  answer: Answer | null
  onAnswer: (a: Answer) => void
  /** 模擬試験では正誤を出さず、選び直せる */
  exam?: boolean
}

export function AnswerArea({ question: q, answer, onAnswer, exam = false }: Props) {
  const [input, setInput] = useState('')
  const locked = answer !== null && !exam
  const state = (value: Answer, right: Answer) =>
    exam ? (value === answer ? 'picked' : undefined) : !locked ? undefined : value === right ? 'right' : value === answer ? 'wrong' : 'dim'
  const mark = (s?: string) => (s === 'right' ? <Check size={20} aria-label="正解" /> : s === 'wrong' ? <X size={20} aria-label="あなたの回答" /> : null)

  if (q.format === 'truefalse')
    return (
      <div className="tf">
        {[true, false].map((v) => (
          <button key={String(v)} data-state={state(v, q.answer)} disabled={locked} aria-pressed={exam ? v === answer : undefined} onClick={() => onAnswer(v)}>
            {v ? <Circle size={44} strokeWidth={2.4} aria-hidden /> : <X size={48} strokeWidth={2.2} aria-hidden />}
            {v ? '正しい' : '誤り'}
          </button>
        ))}
      </div>
    )

  if (q.format === 'choice')
    return (
      <div className="choices">
        {q.choices.map((c, i) => {
          const s = state(i, q.answerIndex)
          return (
            <button key={c.text} data-state={s} disabled={locked} aria-pressed={exam ? i === answer : undefined} onClick={() => onAnswer(i)}>
              <span className="choice-no">{i + 1}</span>
              <span className="choice-text">{c.text}</span>
              {mark(s)}
            </button>
          )
        })}
      </div>
    )

  return (
    <form
      className="numeric"
      onSubmit={(e) => {
        e.preventDefault()
        if (!locked && parseNumber(input) !== null) onAnswer(input)
      }}
    >
      <label htmlFor="numeric-answer">答えを数字で入力</label>
      <div className="numeric-field">
        <input id="numeric-answer" inputMode="decimal" autoComplete="off" value={input} readOnly={locked} onChange={(e) => setInput(e.target.value)} placeholder="0" />
        <span>{q.unit}</span>
      </div>
      {!locked && (
        <button className="btn" disabled={parseNumber(input) === null}>
          回答する
        </button>
      )}
    </form>
  )
}
