import { Navigate, useParams } from 'react-router-dom'
import { FavoriteButton } from '../components/FavoriteButton'
import { BackBar } from '../components/Header'
import { Row, Section } from '../components/ui'
import { fieldName, findTerm, lessons, questions } from '../content'
import { quizUrl } from '../lib/quiz'

export function TermScreen() {
  const term = findTerm(useParams().termId)
  if (!term) return <Navigate to="/glossary" replace />
  const related = lessons.filter((l) => l.termIds.includes(term.id))
  const asked = questions.filter((q) => q.termIds.includes(term.id))

  return (
    <main className="screen">
      <BackBar title="用語集" parent="/glossary">
        <FavoriteButton kind="term" id={term.id} />
      </BackBar>
      <div className="term-head">
        <p>{term.reading}</p>
        <h2>{term.name}</h2>
        <span className="tag" data-tone="green">{fieldName(term.fieldId)}</span>
      </div>
      <p className="term-meaning">{term.meaning}</p>
      <section className="example">
        <h3>身近な例</h3>
        <p>{term.example}</p>
      </section>
      <section className="points">
        <h3>試験でのポイント</h3>
        <p>{term.examPoint}</p>
      </section>
      {(related.length > 0 || asked.length > 0) && (
        <Section title="この用語を学ぶ">
          <div className="card list">
            {related.map((l) => (
              <Row key={l.id} title={l.title} detail="教材" to={`/learn/${l.fieldId}/${l.id}`} />
            ))}
            {asked.length > 0 && (
              <Row title="この用語が出る問題" detail={`${asked.length}問`} to={quizUrl({ ids: asked.map((q) => q.id), title: term.name })} />
            )}
          </div>
        </Section>
      )}
    </main>
  )
}
