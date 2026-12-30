import { CircleCheck, CircleX } from 'lucide-react'
import { useState } from 'react'
import { findTerm, regulationKeysOf } from '../content'
import { lawBaseDate } from '../content/exam'
import { formatDate } from '../lib/date'
import { correctText } from '../lib/quiz'
import type { Question } from '../types/content'

/** 回答後の表示。順序は 正誤 → 正解 → 解説 → 他の選択肢 → 関連用語・補足 で固定。 */
export function Feedback({ question: q, correct }: { question: Question; correct: boolean }) {
  const [openTerm, setOpenTerm] = useState('')
  const others = q.format === 'choice' ? q.choices.filter((c) => c.note) : []
  return (
    <div className="feedback">
      <p className="verdict" data-correct={correct} role="status">
        {correct ? <CircleCheck size={28} aria-hidden /> : <CircleX size={28} aria-hidden />}
        {correct ? '正解' : '不正解'}
      </p>
      <section>
        <h3>正解</h3>
        <p className="answer">{correctText(q)}</p>
      </section>
      <section>
        <h3>解説</h3>
        <p>{q.explanation}</p>
        {q.steps && (
          <ol className="steps">
            {q.steps.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ol>
        )}
      </section>
      <section>
        <h3>{q.format === 'choice' ? '他の選択肢' : '間違えやすい点'}</h3>
        {q.format === 'choice' ? (
          <dl className="others">
            {others.map((c) => (
              <div key={c.text}>
                <dt>{c.text}</dt>
                <dd>{c.note}</dd>
              </div>
            ))}
          </dl>
        ) : (
          <p>{q.otherNote}</p>
        )}
      </section>
      {(q.termIds.length > 0 || q.supplement) && (
        <section>
          <h3>関連用語・補足</h3>
          {q.supplement && <p>{q.supplement}</p>}
          <div className="chips">
            {q.termIds.map((id) => (
              <button key={id} className="chip" aria-expanded={id === openTerm} onClick={() => setOpenTerm(id === openTerm ? '' : id)}>
                {findTerm(id)!.name}
              </button>
            ))}
          </div>
          {/* 演習を中断しないよう、用語集へ移動せずにその場で意味を見せる */}
          {openTerm && <p className="term-inline">{findTerm(openTerm)!.meaning}</p>}
        </section>
      )}
      {regulationKeysOf(q.id).length > 0 && (
        <p className="fine">制度の金額は、法令基準日 {formatDate(lawBaseDate)} のものです。</p>
      )}
    </div>
  )
}
