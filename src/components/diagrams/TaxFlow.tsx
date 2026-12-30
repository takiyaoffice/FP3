const steps = [
  { label: '収入', width: 100 },
  { minus: '必要経費など' },
  { label: '所得', width: 74 },
  { minus: '所得控除' },
  { label: '課税所得', width: 50 },
  { minus: '税率をかける', op: '×' },
  { label: '所得税額', width: 18 },
  { minus: '税額控除' },
  { label: '納める税額', width: 11 },
]

export function TaxFlow() {
  return (
    <ol className="tax-flow">
      {steps.map((s, i) =>
        s.label ? (
          <li key={i}>
            <b>{s.label}</b>
            <span className="tax-bar" style={{ width: `${s.width}%`, animationDelay: `${i * 90}ms` }} />
          </li>
        ) : (
          <li key={i} className="tax-minus">
            <span>{s.op ?? '−'}</span>
            {s.minus}
          </li>
        ),
      )}
    </ol>
  )
}
