import { useState } from 'react'
import { Segment } from '../ui'

const types = {
  term: { end: 210, curve: '', note: '期間が終わると保障も終わり、満期保険金はありません。' },
  whole: { end: 318, curve: 'M24 150 C120 135 220 90 318 62', note: '保障が一生涯続き、解約返戻金が少しずつ増えます。' },
  endow: { end: 210, curve: 'M24 150 C90 140 160 95 210 44', note: '満期まで生存すると、死亡保険金と同額の満期保険金を受け取れます。' },
}
type Kind = keyof typeof types

export function InsuranceTypes() {
  const [kind, setKind] = useState<Kind>('term')
  const { end, curve, note } = types[kind]
  return (
    <>
      <Segment label="保険の種類" value={kind} onChange={setKind} options={[['term', '定期保険'], ['whole', '終身保険'], ['endow', '養老保険']]} />
      <svg viewBox="0 0 330 184" role="img" aria-label={note}>
        <rect x="24" y="44" width={end - 24} height="106" className="d-fill" />
        <text x="36" y="68" className="d-strong">死亡保障</text>
        {curve && <path d={curve} className="d-line" />}
        {curve && <text x={kind === 'whole' ? 188 : 112} y="140">解約返戻金</text>}
        {kind === 'endow' && (
          <>
            <circle cx="210" cy="44" r="6" className="d-dot" />
            <text x="222" y="49" className="d-strong">満期保険金</text>
          </>
        )}
        {kind === 'term' && <text x="222" y="102">満期保険金なし</text>}
        <line x1="24" y1="150" x2="320" y2="150" className="d-axis" />
        <text x="24" y="172">契約</text>
        <text x={kind === 'whole' ? 318 : 210} y="172" textAnchor={kind === 'whole' ? 'end' : 'middle'}>
          {kind === 'whole' ? '一生涯' : '満期'}
        </text>
      </svg>
      <p className="diagram-note">{note}</p>
    </>
  )
}
