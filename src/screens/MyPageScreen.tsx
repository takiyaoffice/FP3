import { Award, Bell, CalendarDays, History, Lock, RotateCcw, Star } from 'lucide-react'
import { FieldIcon } from '../components/FieldIcon'
import { FieldAccuracy } from '../components/FieldAccuracy'
import { PageTitle } from '../components/Header'
import { MonthCalendar } from '../components/StudyCalendar'
import { Bar, IconTile, Row, SampleNote, Section } from '../components/ui'
import { findField } from '../content'
import { examFormats } from '../content/exam'
import { useLearningRecord } from '../hooks/useLearningRecord'
import { formatDate } from '../lib/date'
import { quizUrl } from '../lib/quiz'
import { fieldStat, percent, streak, studyDays, totalMinutes, weakFields } from '../lib/stats'

export function MyPageScreen() {
  const { record, today, isSample } = useLearningRecord()
  const total = totalMinutes(record.days)
  const count = (n: number, unit = '問') => <span className="count">{n}{unit}</span>

  return (
    <main className="screen">
      <PageTitle title="マイページ" />
      {isSample && <SampleNote />}

      <dl className="card stats">
        <div>
          <dt>学習時間</dt>
          <dd>{Math.floor(total / 60)}<small>時間</small>{total % 60}<small>分</small></dd>
        </div>
        <div>
          <dt>学習日数</dt>
          <dd>{studyDays(record.days)}<small>日</small></dd>
        </div>
        <div>
          <dt>連続学習</dt>
          <dd>{streak(record.days, today)}<small>日</small></dd>
        </div>
      </dl>

      <Section title="学習カレンダー">
        <MonthCalendar days={record.days} today={today} />
      </Section>

      <Section title="学科・実技の進捗">
        <div className="card pad track-bars">
          {(['gakka', 'jitsugi'] as const).map((track) => {
            const { done, total: all } = record.trackProgress[track]
            const name = track === 'gakka' ? '学科' : '実技'
            return (
              <div key={track}>
                <p>
                  <span>{name}</span>
                  <span>{done} / {all}問<b>{percent(done, all)}%</b></span>
                </p>
                <Bar value={percent(done, all)} label={`${name}の進捗率`} />
              </div>
            )
          })}
        </div>
      </Section>

      <Section title="苦手分野">
        <div className="card list">
          {weakFields(record.fieldResults).map((id) => (
            <Row
              key={id}
              icon={<FieldIcon id={id} />}
              title={findField(id)!.name}
              detail={`正答率 ${fieldStat(record.fieldResults[id]).rate}%`}
              end={<span className="text-link">解く</span>}
              to={quizUrl({ field: id })}
            />
          ))}
        </div>
      </Section>

      <Section title="分野別の正答率">
        <FieldAccuracy results={record.fieldResults} />
      </Section>

      <Section title="学習の記録">
        <div className="card list">
          <Row icon={<IconTile Icon={RotateCcw} />} title="間違えた問題" end={count(record.wrongQuestions.length)} to="/me/wrong" />
          <Row icon={<IconTile Icon={Star} />} title="お気に入り" end={count(record.favoriteQuestionIds.length + record.favoriteTermIds.length, '件')} to="/me/favorites" />
          <Row icon={<IconTile Icon={History} />} title="復習履歴" end={count(record.reviewHistory.length, '件')} to="/me/history" />
        </div>
      </Section>

      <Section title="模擬試験の結果">
        <ul className="card mock-results">
          {record.mockResults.map((m) => {
            const f = examFormats[m.track]
            const pass = m.score >= f.passScore
            return (
              <li key={m.date + m.track}>
                <p>
                  <span>{f.name}<small>{formatDate(m.date)}</small></span>
                  <b>{m.score}<small> / {f.fullScore}点</small></b>
                </p>
                <Bar value={percent(m.score, f.fullScore)} label={`${f.name}の得点`} />
                <p className="row-detail">{pass ? '合格基準に到達' : `合格基準の${f.passScore}点まで、あと${f.passScore - m.score}点`}</p>
              </li>
            )
          })}
        </ul>
      </Section>

      <Section title="達成バッジ">
        <ul className="badges">
          {record.badges.map((b) => (
            <li key={b.id} className="card" data-earned={b.earnedAt !== null}>
              {b.earnedAt ? <Award size={26} strokeWidth={1.8} aria-hidden /> : <Lock size={24} strokeWidth={1.8} aria-hidden />}
              <b>{b.title}</b>
              <small>{b.earnedAt ? `${formatDate(b.earnedAt, false)} 達成` : b.condition}</small>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="設定・お知らせ">
        <div className="card list">
          <Row icon={<IconTile Icon={CalendarDays} />} title="試験日と学習計画" detail="試験日から逆算して計画を作成" />
          <Row icon={<IconTile Icon={Bell} />} title="更新情報と制度データ" detail="教材の更新、法改正の対応状況" to="/updates" />
        </div>
      </Section>
    </main>
  )
}
