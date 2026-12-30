import { BackBar } from '../components/Header'
import { FieldAccuracy } from '../components/FieldAccuracy'
import { MockResults } from '../components/MockResults'
import { Bar, Empty, Row, Section } from '../components/ui'
import { fieldName } from '../content'
import { useLearningRecord } from '../hooks/useLearningRecord'
import { weakLessons, weeklyAccuracy } from '../lib/analysis'
import { formatDate } from '../lib/date'

export function AnalysisScreen() {
  const { record, data, today } = useLearningRecord()
  const weeks = weeklyAccuracy(data, today)
  const weak = weakLessons(data)
  return (
    <main className="screen">
      <BackBar title="成績分析" parent="/me" />
      {data.history.length === 0 ? (
        <Empty>問題を解くと、正答率の変化とつまずいている単元をここに表示します。</Empty>
      ) : (
        <>
          <Section title="つまずいている単元">
            {weak.length === 0 ? (
              <p className="fine">理解度チェックの問題を3回以上解いた単元のうち、正答率60%未満のものはありません。</p>
            ) : (
              <div className="card list">
                {weak.map(({ lesson, rate, answered }) => (
                  <Row key={lesson.id} title={lesson.title} detail={`${fieldName(lesson.fieldId)}・${answered}回中 正答率${rate}%`} to={`/learn/${lesson.fieldId}/${lesson.id}`} />
                ))}
              </div>
            )}
          </Section>
          <Section title="正答率の変化">
            <ul className="card pad week-rates">
              {weeks.map((w, i) => (
                <li key={w.from}>
                  <span>{i === weeks.length - 1 ? '今週' : `${formatDate(w.from, false)}〜`}</span>
                  <Bar value={w.rate ?? 0} label={`${formatDate(w.from, false)}からの週の正答率`} />
                  <b>{w.rate === null ? '—' : `${w.rate}%`}</b>
                  <small>{w.answered}問</small>
                </li>
              ))}
            </ul>
          </Section>
          <Section title="分野別の正答率">
            <FieldAccuracy results={record.fieldResults} />
          </Section>
        </>
      )}
      {data.mockResults.length > 0 && (
        <Section title="模擬試験の推移">
          <MockResults results={data.mockResults} />
        </Section>
      )}
    </main>
  )
}
