import { fieldName } from '../content'
import { jitsugiKindName } from '../lib/quiz'
import type { Question } from '../types/content'

/** 問題文と資料 */
export function QuestionBody({ question: q }: { question: Question }) {
  return (
    <>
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
                  <td data-long={v.length > 12 || undefined}>{v}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {q.material.note && <p>※ {q.material.note}</p>}
        </div>
      )}
    </>
  )
}
