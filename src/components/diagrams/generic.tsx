import { useState } from 'react'
import { Segment } from '../ui'

/** データだけで作れる汎用の図解 */

export function Flow({ steps }: { steps: [string, string][] }) {
  return (
    <ol className="g-flow">
      {steps.map(([title, body], i) => (
        <li key={title}>
          <span className="g-no">{i + 1}</span>
          <span>
            <b>{title}</b>
            <small>{body}</small>
          </span>
        </li>
      ))}
    </ol>
  )
}

export function Compare({ items }: { items: { name: string; rows: [string, string][]; note?: string }[] }) {
  const [index, setIndex] = useState('0')
  const item = items[Number(index)]
  return (
    <>
      <Segment label="比べるもの" value={index} onChange={setIndex} options={items.map((it, i) => [String(i), it.name])} />
      <dl className="g-compare" key={index}>
        {item.rows.map(([k, v]) => (
          <div key={k}>
            <dt>{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>
      {item.note && <p className="diagram-note g-note">{item.note}</p>}
    </>
  )
}

export function Timeline({ points }: { points: [string, string][] }) {
  return (
    <ol className="g-timeline">
      {points.map(([when, what]) => (
        <li key={when}>
          <b>{when}</b>
          <span>{what}</span>
        </li>
      ))}
    </ol>
  )
}

export function Layers({ layers }: { layers: [string, string][] }) {
  return (
    <ul className="g-layers">
      {layers.map(([name, body]) => (
        <li key={name}>
          <b>{name}</b>
          <span>{body}</span>
        </li>
      ))}
    </ul>
  )
}
