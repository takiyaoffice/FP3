import { useState } from 'react'
import { BackBar } from '../components/Header'
import { useToast } from '../components/Toast'
import { TodayMenu } from '../components/TodayMenu'
import { Section, Segment } from '../components/ui'
import { fieldName, lessons } from '../content'
import { useLearningRecord } from '../hooks/useLearningRecord'
import { addDays, daysBetween, formatDate, weekOf } from '../lib/date'
import { lessonSchedule, lessonsPerDay, MAX_LESSONS_PER_DAY, phases, setExamDate } from '../lib/plan'
import { updateData } from '../lib/store'

const goals: [string, string][] = [['60', '1時間'], ['180', '3時間'], ['300', '5時間'], ['420', '7時間']]

export function PlanScreen() {
  const { record, data, today } = useLearningRecord()
  const toast = useToast()
  const { examDate, planStart, weeklyGoalMinutes } = data.settings
  const [date, setDate] = useState(examDate ?? '')
  const valid = /^\d{4}-\d{2}-\d{2}$/.test(date) && date > today
  const active = examDate && examDate > today ? examDate : null

  return (
    <main className="screen">
      <BackBar title="学習計画" parent="/" />
      <form
        className="card pad plan-form"
        onSubmit={(e) => {
          e.preventDefault()
          if (!valid) return
          updateData((d, t) => setExamDate(d, date, t))
          toast('試験日から計画を作りました')
        }}
      >
        <label htmlFor="exam-date">試験日</label>
        <input id="exam-date" type="date" value={date} min={addDays(today, 1)} onChange={(e) => setDate(e.target.value)} />
        <p className="fine">試験はCBT方式で、随時受検できます。まだ予約していなければ、目標の日を入れてください。</p>
        <button className="btn" disabled={!valid || date === examDate}>
          {examDate ? '計画を作り直す' : '計画を作る'}
        </button>
        {examDate && (
          <button
            type="button"
            className="btn"
            data-kind="sub"
            onClick={() => {
              updateData((d, t) => setExamDate(d, null, t))
              setDate('')
            }}
          >
            試験日を取り消す
          </button>
        )}
      </form>

      <Section title="1週間の目標時間">
        <Segment
          label="1週間の目標時間"
          options={goals}
          value={String(weeklyGoalMinutes)}
          onChange={(v) => updateData((d) => ({ ...d, settings: { ...d.settings, weeklyGoalMinutes: Number(v) } }))}
        />
      </Section>

      {record.todayMenu.length > 0 && (
        <Section title="今日のメニュー">
          <TodayMenu items={record.todayMenu} />
        </Section>
      )}

      {active && <Schedule data={data} today={today} exam={active} start={planStart ?? today} />}
    </main>
  )
}

function Schedule({ data, today, exam, start }: { data: Parameters<typeof lessonSchedule>[0]; today: string; exam: string; start: string }) {
  const { learnEnd, finalStart } = phases(start, exam)
  const perDay = lessonsPerDay(data, today)
  const schedule = lessonSchedule(data, today)
  const done = lessons.length - schedule.length
  const weeks = new Map<string, typeof schedule>()
  for (const s of schedule) {
    const monday = weekOf(s.date)[0]
    weeks.set(monday, [...(weeks.get(monday) ?? []), s])
  }
  const range = (from: string, to: string) => (from >= to ? formatDate(to, false) : `${formatDate(from, false)}〜${formatDate(to, false)}`)
  const stages = [
    { name: '教材で基礎を学ぶ', from: start, to: learnEnd, detail: `全${lessons.length}単元のうち${done}単元が完了` },
    { name: '問題演習で定着させる', from: addDays(learnEnd, 1), to: addDays(finalStart, -1), detail: '解いていない問題と、苦手分野を中心に' },
    { name: '仕上げと復習', from: finalStart, to: addDays(exam, -1), detail: '間違えた問題をなくす' },
  ].filter((s) => s.from <= s.to)

  return (
    <>
      <Section title="試験日までの流れ">
        <ol className="card pad g-timeline stages">
          {stages.map((s) => (
            <li key={s.name} data-now={s.from <= today && today <= s.to} data-past={s.to < today}>
              <b>{s.name}</b>
              <span>{range(s.from, s.to)}</span>
              <span>{s.detail}</span>
            </li>
          ))}
          <li>
            <b>試験日</b>
            <span>
              {formatDate(exam)}（あと{daysBetween(today, exam)}日）
            </span>
          </li>
        </ol>
      </Section>
      {perDay > MAX_LESSONS_PER_DAY && (
        <p className="notice">このままだと1日{perDay}単元のペースが必要です。試験日を遅らせることも検討しましょう。</p>
      )}
      {schedule.length > 0 && (
        <Section title="教材の予定">
          <div className="stack">
            {[...weeks].map(([monday, items]) => (
              <section key={monday} className="card pad plan-week">
                <h3>{range(monday < today ? today : monday, addDays(monday, 6))}</h3>
                <ul>
                  {items.map(({ lesson }) => (
                    <li key={lesson.id}>
                      {lesson.title}
                      <small>{fieldName(lesson.fieldId)}</small>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
          <p className="fine">終わらなかった単元は、残りの日数に自動で割り振り直します。</p>
        </Section>
      )}
    </>
  )
}
