import { ChevronLeft, ChevronRight, RefreshCw } from 'lucide-react'
import { useState } from 'react'
import { BackBar } from '../components/Header'
import { Bar } from '../components/ui'
import { fieldName, terms } from '../content'
import { useStudyTimer } from '../hooks/useStudyTimer'
import { shuffle } from '../lib/quiz'

export function FlashcardsScreen() {
  useStudyTimer()
  const [deck] = useState(() => shuffle(terms))
  const [index, setIndex] = useState(0)
  const [open, setOpen] = useState(false)
  const term = deck[index]
  const move = (n: number) => {
    setIndex(index + n)
    setOpen(false)
  }

  return (
    <main className="screen has-action focus">
      <BackBar title="暗記カード" parent="/glossary" close>
        <span className="counter">{index + 1} / {deck.length}</span>
      </BackBar>
      <Bar value={((index + 1) / deck.length) * 100} label="カードの進み具合" />
      <button className="flashcard" data-open={open} onClick={() => setOpen(!open)}>
        <span className="tag" data-tone="green">{fieldName(term.fieldId)}</span>
        <span className="flash-body" aria-live="polite">
          {open ? (
            <>
              <span className="flash-meaning">{term.meaning}</span>
              <span className="flash-point">{term.examPoint}</span>
            </>
          ) : (
            <>
              <small>{term.reading}</small>
              <span className="flash-name">{term.name}</span>
            </>
          )}
        </span>
        <span className="flash-hint">
          <RefreshCw size={16} aria-hidden />
          {open ? 'タップで用語に戻す' : 'タップで意味を見る'}
        </span>
      </button>
      <div className="action-bar split">
        <button className="btn" data-kind="sub" disabled={index === 0} onClick={() => move(-1)}>
          <ChevronLeft size={20} aria-hidden />
          前へ
        </button>
        <button className="btn" disabled={index === deck.length - 1} onClick={() => move(1)}>
          次へ
          <ChevronRight size={20} aria-hidden />
        </button>
      </div>
    </main>
  )
}
