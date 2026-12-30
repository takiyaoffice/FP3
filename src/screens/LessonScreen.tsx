import { CircleCheck, Lightbulb } from 'lucide-react'
import { useEffect } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { Diagram } from '../components/diagrams'
import { BackBar } from '../components/Header'
import { Row, Section } from '../components/ui'
import { fieldName, findLesson, findTerm, questionsOfLesson } from '../content'
import { lawBaseDate } from '../content/exam'
import { useStudyData } from '../hooks/useLearningRecord'
import { useStudyTimer } from '../hooks/useStudyTimer'
import { formatDate } from '../lib/date'
import { updateData } from '../lib/store'
import { quizUrl } from '../lib/quiz'

export function LessonScreen() {
  const lesson = findLesson(useParams().lessonId)
  const { data } = useStudyData()
  const id = lesson?.id
  useStudyTimer()
  useEffect(() => {
    if (id) updateData((d) => (d.lastLessonId === id ? d : { ...d, lastLessonId: id }))
  }, [id])
  if (!lesson) return <Navigate to="/learn" replace />

  return (
    <main className="screen has-action lesson" key={lesson.id}>
      <BackBar title={fieldName(lesson.fieldId)} parent={`/learn/${lesson.fieldId}`} />
      <h2 className="lesson-title">{lesson.title}</h2>
      {data.lessons[lesson.id] && (
        <p className="lesson-done">
          <CircleCheck size={18} aria-hidden />
          {formatDate(data.lessons[lesson.id])}に完了
        </p>
      )}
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

      <Section title="もっと練習する">
        <div className="card list">
          <Row
            title="この単元の練習問題"
            detail={`収録${questionsOfLesson(lesson.id).length}問から10問ずつ（まだ解いていない問題を優先）`}
            to={quizUrl({ unit: lesson.id, limit: 10, title: `練習：${lesson.title}` })}
          />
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

      {!data.lessons[lesson.id] && <p className="fine">理解度チェックを最後まで解くと、この単元は完了になります。</p>}

      <div className="action-bar">
        <Link className="btn" to={quizUrl({ ids: lesson.checkQuestionIds, title: '理解度チェック', lesson: lesson.id })}>
          理解度チェック（{lesson.checkQuestionIds.length}問）
        </Link>
      </div>
    </main>
  )
}
