import { Layers, ListChecks, Search, X } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { PageTitle } from '../components/Header'
import { Empty, Row, Segment } from '../components/ui'
import { fieldName, fields, terms } from '../content'
import { quizUrl } from '../lib/quiz'
import { byReading, kanaRow, kanaRows, searchTerms } from '../lib/terms'

export function GlossaryScreen() {
  const [query, setQuery] = useState('')
  const [order, setOrder] = useState<'kana' | 'field'>('kana')

  const groups = useMemo(() => {
    const hits = searchTerms(terms, query).sort(byReading)
    const all =
      order === 'kana'
        ? kanaRows.map((row) => ({ key: row, title: `${row}行`, terms: hits.filter((t) => kanaRow(t.reading) === row) }))
        : fields.map((f) => ({ key: f.id, title: f.name, terms: hits.filter((t) => t.fieldId === f.id) }))
    return all.filter((g) => g.terms.length > 0)
  }, [query, order])

  const jump = (key: string) => document.getElementById(`group-${key}`)?.scrollIntoView({ block: 'start' })

  return (
    <main className="screen">
      <PageTitle title="用語集" />
      <div className="search">
        <Search size={20} aria-hidden />
        <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="用語・よみ・意味で検索" aria-label="用語を検索" />
        {query && (
          <button className="icon-btn" onClick={() => setQuery('')} aria-label="検索をクリア">
            <X size={18} aria-hidden />
          </button>
        )}
      </div>

      {!query && (
        <div className="two-col">
          <Link to="/cards" className="card tool-card">
            <Layers size={24} strokeWidth={1.8} aria-hidden />
            暗記カード
          </Link>
          <Link to={quizUrl({ source: 'terms' })} className="card tool-card">
            <ListChecks size={24} strokeWidth={1.8} aria-hidden />
            用語クイズ
          </Link>
        </div>
      )}

      <Segment label="並び順" value={order} onChange={setOrder} options={[['kana', '五十音順'], ['field', '分野別']]} />
      {order === 'kana' && !query && (
        <div className="kana" role="group" aria-label="行へ移動">
          {kanaRows.map((row) => (
            <button key={row} disabled={!groups.some((g) => g.key === row)} onClick={() => jump(row)}>
              {row}
            </button>
          ))}
        </div>
      )}

      {groups.length === 0 && <Empty>「{query}」に一致する用語はありません。別の言葉でお試しください。</Empty>}
      {groups.map((g) => (
        <section key={g.key} id={`group-${g.key}`} className="term-group">
          <h2>{g.title}</h2>
          <div className="card list">
            {g.terms.map((t) => (
              <Row key={t.id} title={t.name} detail={order === 'kana' ? fieldName(t.fieldId) : t.reading} to={`/glossary/${t.id}`} />
            ))}
          </div>
        </section>
      ))}
    </main>
  )
}
