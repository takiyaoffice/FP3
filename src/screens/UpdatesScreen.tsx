import { BackBar } from '../components/Header'
import { Section } from '../components/ui'
import { lawBaseDate, lawBasePeriod } from '../content/exam'
import { regulations } from '../content/regulations'
import { updates } from '../content/updates'
import { formatDate } from '../lib/date'

const kinds = { law: '制度改正', content: '教材', app: 'アプリ' }

export function UpdatesScreen() {
  return (
    <main className="screen">
      <BackBar title="更新情報と制度データ" parent="/me" />
      <section className="law-base">
        <p>教材の法令基準日</p>
        <h2>{formatDate(lawBaseDate)}</h2>
        <p>{lawBasePeriod}に対応</p>
      </section>

      <Section title="更新履歴">
        <ul className="stack">
          {updates.map((u) => (
            <li key={u.id} className="card pad update">
              <p className="row-detail">
                <span className="tag" data-tone="green">{kinds[u.kind]}</span>
                {formatDate(u.date)}
              </p>
              <h3>{u.title}</h3>
              <p>{u.body}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="教材で使っている制度の値">
        <ul className="card reg-list">
          {regulations.map((r) => (
            <li key={r.key}>
              <p>{r.label}</p>
              <b>{r.value}</b> {!r.verified && <span className="tag">再確認予定</span>}
              <p className="row-detail">
                {formatDate(r.asOf)}時点・<a href={r.source.url}>{r.source.name}</a>
              </p>
            </li>
          ))}
        </ul>
      </Section>
    </main>
  )
}
