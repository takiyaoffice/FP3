import { Bell, BookOpen, Check, ChevronRight, Flame, PencilLine, Play, RotateCcw } from 'lucide-react'
import { Link } from 'react-router-dom'
import { TrackProgress } from '../components/TrackProgress'
import { Bar, SampleNote, Section, WeakTag } from '../components/ui'
import { fieldName, findLesson } from '../content'
import { useLearningRecord } from '../hooks/useLearningRecord'
import { daysBetween, formatDate, formatMinutes } from '../lib/date'
import { quizUrl } from '../lib/quiz'
import { percent, streak, weakFields, weekMinutes } from '../lib/stats'

const menuIcons = { lesson: BookOpen, quiz: PencilLine, review: RotateCcw }

export function HomeScreen() {
  const { record, today, isSample } = useLearningRecord()
  const lesson = findLesson(record.lastLessonId)
  const week = weekMinutes(record.days, today)
  const weak = weakFields(record.fieldResults)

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
          <Link to="/me" className="hero-streak">
            <Flame size={20} aria-hidden />
            <b>{streak(record.days, today)}日</b>
            連続学習中
          </Link>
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
        </div>
      </Section>

      <Section title="学習状況" action={{ label: '詳しく見る', to: '/me' }}>
        <div className="card status-card">
          <TrackProgress progress={record.trackProgress} />
          {weak.length > 0 && (
            <Link to={quizUrl({ field: weak[0] })} className="row status-weak">
              <WeakTag />
              <span className="row-main">{weak.map(fieldName).join('、')}</span>
              <span className="text-link">解く</span>
              <ChevronRight size={18} className="row-chevron" aria-hidden />
            </Link>
          )}
        </div>
      </Section>
    </main>
  )
}
