import { Bell, BookOpen, Check, ChevronRight, Flame, PencilLine, Play, RotateCcw } from 'lucide-react'
import { Link } from 'react-router-dom'
import { FieldAccuracy } from '../components/FieldAccuracy'
import { WeekStrip } from '../components/StudyCalendar'
import { Bar, Ring, SampleNote, Section } from '../components/ui'
import { fieldName, findLesson } from '../content'
import { useLearningRecord } from '../hooks/useLearningRecord'
import { daysBetween, formatDate, formatMinutes } from '../lib/date'
import { quizUrl } from '../lib/quiz'
import { dueReviews, percent, streak, weakFields, weekMinutes } from '../lib/stats'

const menuIcons = { lesson: BookOpen, quiz: PencilLine, review: RotateCcw }

export function HomeScreen() {
  const { record, today, isSample } = useLearningRecord()
  const lesson = findLesson(record.lastLessonId)
  const week = weekMinutes(record.days, today)
  const due = dueReviews(record, today)
  const weak = weakFields(record.fieldResults)
  const menuDone = record.todayMenu.filter((m) => m.done).length

  return (
    <main className="screen">
      <header className="brand">
        <p>
          <b>FP3級</b> 合格ノート
        </p>
        <Link to="/updates" className="icon-btn" aria-label="お知らせと制度改正">
          <Bell size={22} strokeWidth={1.8} aria-hidden />
        </Link>
      </header>
      {isSample && <SampleNote />}

      <section className="hero" aria-label="学習の状況">
        <div className="hero-top">
          {record.examDate && (
            <h1>
              <span>試験まで</span>
              <span className="hero-days">
                {daysBetween(today, record.examDate)}
                <small>日</small>
              </span>
              <span>{formatDate(record.examDate)}</span>
            </h1>
          )}
          <p className="hero-streak">
            <Flame size={20} aria-hidden />
            <b>{streak(record.days, today)}日</b>
            連続学習中
          </p>
        </div>
        <div className="hero-goal">
          <p>
            <span>今週の目標</span>
            <span>
              {formatMinutes(week)} / {formatMinutes(record.weeklyGoalMinutes)}
              <b>{percent(week, record.weeklyGoalMinutes)}%</b>
            </span>
          </p>
          <Bar value={Math.min(100, percent(week, record.weeklyGoalMinutes))} tone="light" label="今週の目標達成率" />
        </div>
        {lesson && (
          <Link to={`/learn/${lesson.fieldId}/${lesson.id}`} className="hero-resume">
            <span className="hero-play">
              <Play size={18} fill="currentColor" aria-hidden />
            </span>
            <span>
              <small>続きから学習</small>
              {lesson.title}
            </span>
            <ChevronRight size={20} aria-hidden />
          </Link>
        )}
      </section>

      <Section title="今日のメニュー">
        <div className="card list">
          {record.todayMenu.map((m) => {
            const Icon = m.done ? Check : menuIcons[m.kind]
            return (
              <Link key={m.id} to={m.to} className="row" data-done={m.done}>
                <span className="icon-tile">
                  <Icon size={22} strokeWidth={m.done ? 2.6 : 1.8} aria-hidden />
                </span>
                <span className="row-main">
                  <span className="row-title">{m.title}</span>
                  <span className="row-detail">
                    {m.detail}・約{m.minutes}分{m.done && '・完了'}
                  </span>
                </span>
                <ChevronRight size={18} className="row-chevron" aria-hidden />
              </Link>
            )
          })}
          <p className="list-foot">
            {record.todayMenu.length}件中{menuDone}件が完了
          </p>
        </div>
      </Section>

      {due.length > 0 && (
        <Link to={quizUrl({ ids: due.map((d) => d.questionId), title: '復習' })} className="review-card">
          <RotateCcw size={22} aria-hidden />
          <span>
            <b>{due.length}問</b>が復習のタイミングです
          </span>
          <span className="review-go">
            復習する
            <ChevronRight size={16} aria-hidden />
          </span>
        </Link>
      )}

      <Section title="学習の進み具合">
        <div className="two-col">
          {(['gakka', 'jitsugi'] as const).map((track) => {
            const { done, total } = record.trackProgress[track]
            const name = track === 'gakka' ? '学科' : '実技'
            return (
              <Link key={track} to={`/practice?track=${track}`} className="card progress-card">
                <h3>{name}</h3>
                <Ring value={percent(done, total)} label={`${name}の進捗率`} />
                <p>
                  {done} / {total}問
                </p>
              </Link>
            )
          })}
        </div>
      </Section>

      <Section title="分野別の正答率">
        {weak.length > 0 && (
          <p className="section-lead">
            苦手は<b>{weak.map(fieldName).join('、')}</b>。選ぶと問題を解けます。
          </p>
        )}
        <FieldAccuracy results={record.fieldResults} />
      </Section>

      <Section title="今週の学習" action={{ label: 'カレンダー', to: '/me' }}>
        <div className="card pad">
          <WeekStrip days={record.days} today={today} />
        </div>
      </Section>
    </main>
  )
}
