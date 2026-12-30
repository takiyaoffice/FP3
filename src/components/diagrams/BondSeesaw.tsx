import { useState } from 'react'
import { Segment } from '../ui'

export function BondSeesaw() {
  const [move, setMove] = useState<'up' | 'flat' | 'down'>('up')
  const angle = { up: 12, flat: 0, down: -12 }[move]
  const note = {
    up: '新しい債券のほうが利子が多いので、今の債券は値下がりします。',
    flat: '金利が変わらなければ、債券価格もつり合ったままです。',
    down: '今の債券のほうが利子が多いので、値上がりします。',
  }[move]
  // 皿は水平のまま、支点からの高さだけを変える
  const dy = Math.sin((angle * Math.PI) / 180) * 105
  return (
    <>
      <Segment label="市場金利" value={move} onChange={setMove} options={[['up', '金利が上がる'], ['flat', '変わらない'], ['down', '金利が下がる']]} />
      <svg viewBox="0 0 330 190" role="img" aria-label={note}>
        <path d="M165 116 L190 172 H140 Z" className="d-base" />
        <g className="d-move" style={{ transform: `rotate(${angle}deg)`, transformOrigin: '165px 116px' }}>
          <rect x="45" y="111" width="240" height="10" rx="5" className="d-beam" />
        </g>
        <g className="d-move" style={{ transform: `translateY(${-dy}px)` }}>
          <rect x="61" y="86" width="8" height="26" className="d-beam" />
          <rect x="17" y="44" width="96" height="46" rx="10" className="d-solid" />
          <text x="65" y="73" textAnchor="middle" className="d-inverse">市場金利</text>
        </g>
        <g className="d-move" style={{ transform: `translateY(${dy}px)` }}>
          <rect x="261" y="86" width="8" height="26" className="d-beam" />
          <rect x="217" y="44" width="96" height="46" rx="10" className="d-outline" />
          <text x="265" y="73" textAnchor="middle" className="d-strong">債券価格</text>
        </g>
      </svg>
      <p className="diagram-note">{note}</p>
    </>
  )
}
