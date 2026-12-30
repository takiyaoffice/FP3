import { Check, ChevronLeft, ChevronRight } from 'lucide-react'
import { useState } from 'react'
import { formatDate, formatMinutes, fromISO, toISO, WEEKDAYS, weekdayIndex, weekOf } from '../lib/date'
import type { LearningRecord } from '../types/learning'

interface Props {
  days: LearningRecord['days']
  today: string
}

/** ホーム用：今週の7日間 */
export function WeekStrip({ days, today }: Props) {
  const minutes = new Map(days.map((d) => [d.date, d.minutes]))
  return (
    <ol className="week">
      {weekOf(today).map((date, i) => {
        const min = minutes.get(date) ?? 0
        return (
          <li key={date} data-today={date === today} data-studied={min > 0} data-future={date > today}>
            <span className="week-name">{WEEKDAYS[i]}</span>
            <span className="week-dot" aria-label={`${formatDate(date, false)} ${min > 0 ? `${min}分学習` : '学習なし'}`}>
              {min > 0 ? <Check size={18} strokeWidth={2.6} aria-hidden /> : fromISO(date).getDate()}
            </span>
            <span className="week-min">{min > 0 ? `${min}分` : ''}</span>
          </li>
        )
      })}
    </ol>
  )
}

const level = (min: number) => (min === 0 ? 0 : min < 20 ? 1 : min < 40 ? 2 : 3)

/** マイページ用：月ごとのカレンダー */
export function MonthCalendar({ days, today }: Props) {
  const [offset, setOffset] = useState(0)
  const [selected, setSelected] = useState(today)
  const minutes = new Map(days.map((d) => [d.date, d.minutes]))

  const t = fromISO(today)
  const first = new Date(t.getFullYear(), t.getMonth() + offset, 1)
  const count = new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate()
  const dates = Array.from({ length: count }, (_, i) => toISO(new Date(first.getFullYear(), first.getMonth(), i + 1)))
  const blanks = weekdayIndex(dates[0])
  const selectedMin = minutes.get(selected) ?? 0

  return (
    <div className="card month">
      <div className="month-head">
        <button className="icon-btn" onClick={() => setOffset(offset - 1)} aria-label="前の月">
          <ChevronLeft size={20} aria-hidden />
        </button>
        <h3>
          {first.getFullYear()}年{first.getMonth() + 1}月
        </h3>
        <button className="icon-btn" onClick={() => setOffset(offset + 1)} disabled={offset >= 0} aria-label="次の月">
          <ChevronRight size={20} aria-hidden />
        </button>
      </div>
      <div className="month-grid">
        {WEEKDAYS.map((w) => (
          <span key={w} className="month-week">
            {w}
          </span>
        ))}
        {Array.from({ length: blanks }, (_, i) => (
          <span key={`b${i}`} />
        ))}
        {dates.map((date) => (
          <button
            key={date}
            data-level={level(minutes.get(date) ?? 0)}
            data-today={date === today}
            aria-pressed={date === selected}
            aria-label={`${formatDate(date)} ${minutes.get(date) ?? 0}分`}
            disabled={date > today}
            onClick={() => setSelected(date)}
          >
            {fromISO(date).getDate()}
          </button>
        ))}
      </div>
      <p className="month-detail">
        {formatDate(selected, false)}
        <b>{selectedMin > 0 ? formatMinutes(selectedMin) : '学習なし'}</b>
      </p>
    </div>
  )
}
