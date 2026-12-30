import { Bell, CalendarDays, ChevronRight, Flame, Play } from 'lucide-react'
import { Link } from 'react-router-dom'
import { TodayMenu } from '../components/TodayMenu'
import { TrackProgress } from '../components/TrackProgress'
import { Bar, Empty, SaveWarning, Section, WeakTag } from '../components/ui'
import { fieldName } from '../content'
import { examFormats } from '../content/exam'
import { useLearningRecord } from '../hooks/useLearningRecord'
import { daysBetween, formatDate, formatMinutes } from '../lib/date'
import { loadMock } from '../lib/mock'
import { resumeLesson } from '../lib/progress'
import { quizUrl } from '../lib/quiz'
import { loadSession } from '../lib/session'
import { percent, streak, weakFields, weekMinutes } from '../lib/stats'

export function HomeScreen() {
  const { record, data, saved, today } = useLearningRecord()
  const { examDate, weeklyGoalMinutes } = data.settings
  const session = loadSession()
  const lesson = resumeLesson(data)
  const week = weekMinutes(record.days, today)
  const weak = weakFields(record.fieldResults)
  const days = streak(record.days, today)
  const mock = loadMock()
  const resume = mock
    ? { to: '/mock', label: '模擬試験の途中', title: `${examFormats[mock.track].name}（${mock.answers.filter((a) => a !== null).length}問回答済み）` }
    : session
    ? { to: '/quiz?resume=1', label: '演習の続き', title: `${session.title}（${session.answers.length + 1}問目から）` }
    : lesson && {
        to: `/learn/${lesson.fieldId}/${lesson.id}`,
        label: Object.keys(data.lessons).length > 0 || data.lastLessonId ? '続きから学習' : '最初の単元',
        title: lesson.title,
      }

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
      {!saved && <SaveWarning />}

      <section className="hero" aria-label="学習の状況">
        <div className="hero-top">
          {examDate && examDate >= today ? (
            <h1>
              <span>試験まで</span>
              <span className="hero-days">
                {daysBetween(today, examDate)}
                <small>日</small>
              </span>
              <span>{formatDate(examDate)}</span>
            </h1>
          ) : (
            <h1>
              <span className="hero-lead">試験日を決めましょう</span>
              <Link to="/plan" className="hero-set">
                <CalendarDays size={18} aria-hidden />
                試験日を設定
              </Link>
            </h1>
          )}
          <Link to="/me" className="hero-streak">
            <Flame size={20} aria-hidden />
            <b>{days}日</b>
            連続学習
          </Link>
        </div>
        <div className="hero-goal">
          <p>
            <span>今週の目標</span>
            <span>
              {formatMinutes(week)} / {formatMinutes(weeklyGoalMinutes)}
              <b>{percent(week, weeklyGoalMinutes)}%</b>
            </span>
          </p>
          <Bar value={Math.min(100, percent(week, weeklyGoalMinutes))} tone="light" label="今週の目標達成率" />
        </div>
        {resume && (
          <Link to={resume.to} className="hero-resume">
            <span className="hero-play">
              <Play size={18} fill="currentColor" aria-hidden />
            </span>
            <span>
              <small>{resume.label}</small>
              {resume.title}
            </span>
            <ChevronRight size={20} aria-hidden />
          </Link>
        )}
      </section>

      <Section title="今日のメニュー" action={{ label: '学習計画', to: '/plan' }}>
        {record.todayMenu.length > 0 ? <TodayMenu items={record.todayMenu} /> : <Empty>今日のメニューはありません。</Empty>}
      </Section>

      <Section title="学習状況" action={{ label: '詳しく見る', to: '/me' }}>
        <div className="card status-card">
          <TrackProgress progress={record.trackProgress} />
          {weak.length > 0 && (
            <Link to={quizUrl({ field: weak[0], limit: 10 })} className="row status-weak">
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
