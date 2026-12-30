import { CircleCheck, Lightbulb } from 'lucide-react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { Diagram } from '../components/diagrams'
import { BackBar } from '../components/Header'
import { Row, Section } from '../components/ui'
import { fieldName, findLesson, findTerm } from '../content'
import { lawBaseDate } from '../content/exam'
import { formatDate } from '../lib/date'
import { quizUrl } from '../lib/quiz'

export function LessonScreen() {
  const lesson = findLesson(useParams().lessonId)
  if (!lesson) return <Navigate to="/learn" replace />

  return (
    <main className="screen has-action lesson" key={lesson.id}>
      <BackBar title={fieldName(lesson.fieldId)} parent={`/learn/${lesson.fieldId}`} />
      <h2 className="lesson-title">{lesson.title}</h2>
      <p className="lesson-lead">{lesson.lead}</p>

      <Diagram spec={lesson.diagram} />

      {lesson.sections.map((s) => (
        <section key={s.heading} className="prose">
          <h3>{s.heading}</h3>
          <p>{s.body}</p>
        </section>
      ))}

      <section className="example">
        <h3>
          <Lightbulb size={20} aria-hidden />
          身近な例
        </h3>
        <h4>{lesson.example.title}</h4>
        <p>{lesson.example.body}</p>
      </section>

      <section className="points">
        <h3>試験で重要なポイント</h3>
        <ul>
          {lesson.examPoints.map((p) => (
            <li key={p}>
              <CircleCheck size={20} aria-hidden />
              {p}
            </li>
          ))}
        </ul>
      </section>

      <Section title="重要用語">
        <div className="chips">
          {lesson.termIds.map((id) => (
            <Link key={id} to={`/glossary/${id}`} className="chip">
              {findTerm(id)!.name}
            </Link>
          ))}
        </div>
      </Section>

      <Section title="関連する単元">
        <div className="card list">
          {lesson.relatedLessonIds.map((id) => {
            const l = findLesson(id)!
            return <Row key={id} title={l.title} detail={fieldName(l.fieldId)} to={`/learn/${l.fieldId}/${l.id}`} />
          })}
        </div>
      </Section>
      <p className="fine">
        更新日 {formatDate(lesson.updatedAt)}・法令基準日 {formatDate(lawBaseDate)}
      </p>

      <div className="action-bar">
        <Link className="btn" to={quizUrl({ ids: lesson.checkQuestionIds, title: '理解度チェック' })}>
          理解度チェック（{lesson.checkQuestionIds.length}問）
        </Link>
      </div>
    </main>
  )
}
