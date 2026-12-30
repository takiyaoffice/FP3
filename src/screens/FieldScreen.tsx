import { Check, ChevronRight, NotebookPen, PencilLine } from 'lucide-react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { FieldIcon } from '../components/FieldIcon'
import { BackBar } from '../components/Header'
import { IconTile, Row, Section, SoonTag } from '../components/ui'
import { findField, findLesson, terms } from '../content'
import { useStudyData } from '../hooks/useLearningRecord'
import { countQuestions, quizUrl } from '../lib/quiz'

export function FieldScreen() {
  const field = findField(useParams().fieldId)
  const { data } = useStudyData()
  if (!field) return <Navigate to="/learn" replace />
  const fieldTerms = terms.filter((t) => t.fieldId === field.id)

  return (
    <main className="screen">
      <BackBar title="教材" parent="/learn" />
      <div className="field-head">
        <FieldIcon id={field.id} />
        <h2>{field.name}</h2>
        <p>{field.summary}</p>
      </div>

      <Section title="単元">
        <ol className="card units">
          {field.units.map((u, i) => {
            const lesson = findLesson(u.lessonId)
            const body = (
              <>
                <span className="unit-no" data-done={Boolean(lesson && data.lessons[lesson.id])}>
                  {lesson && data.lessons[lesson.id] ? <Check size={18} strokeWidth={2.6} aria-label="完了" /> : i + 1}
                </span>
                <span className="row-main">
                  <span className="row-title">{u.title}</span>
                  {lesson && <span className="row-detail">約{lesson.minutes}分・理解度チェック{lesson.checkQuestionIds.length}問</span>}
                </span>
                {lesson ? <ChevronRight size={18} className="row-chevron" aria-hidden /> : <SoonTag />}
              </>
            )
            return (
              <li key={u.title}>
                {lesson ? (
                  <Link to={`/learn/${field.id}/${lesson.id}`} className="row">
                    {body}
                  </Link>
                ) : (
                  <div className="row" data-soon>
                    {body}
                  </div>
                )}
              </li>
            )
          })}
        </ol>
      </Section>

      <Section title="この分野の問題">
        <div className="card list">
          <Row
            icon={<IconTile Icon={PencilLine} />}
            title="学科の問題を解く"
            detail={`収録${countQuestions({ track: 'gakka', field: field.id })}問から20問ずつ`}
            to={quizUrl({ track: 'gakka', field: field.id, limit: 20 })}
          />
          <Row
            icon={<IconTile Icon={NotebookPen} />}
            title="実技の問題を解く"
            detail={`収録${countQuestions({ track: 'jitsugi', field: field.id })}問から10問ずつ`}
            to={quizUrl({ track: 'jitsugi', field: field.id, limit: 10 })}
          />
        </div>
      </Section>

      <Section title="重要用語">
        <div className="chips">
          {fieldTerms.map((t) => (
            <Link key={t.id} to={`/glossary/${t.id}`} className="chip">
              {t.name}
            </Link>
          ))}
        </div>
      </Section>
    </main>
  )
}
