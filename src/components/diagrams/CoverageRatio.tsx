import { useState } from 'react'

export function CoverageRatio() {
  const [coverage, setCoverage] = useState(50)
  const [floors, setFloors] = useState(2)
  const side = 110 * Math.sqrt(coverage / 100)
  const w = 110 * (coverage / 100)
  return (
    <>
      <svg viewBox="0 0 330 172" role="img" aria-label={`建蔽率${coverage}%、容積率${coverage * floors}%`}>
        <text x="75" y="16" textAnchor="middle">真上から見る</text>
        <rect x="20" y="28" width="110" height="110" className="d-site" />
        <rect x={75 - side / 2} y={83 - side / 2} width={side} height={side} className="d-building" />
        <text x="75" y="160" textAnchor="middle" className="d-strong">建蔽率 {coverage}%</text>
        <text x="245" y="16" textAnchor="middle">横から見る</text>
        <line x1="190" y1="138" x2="300" y2="138" className="d-axis" />
        {Array.from({ length: floors }, (_, i) => (
          <rect key={i} x={245 - w / 2} y={138 - (i + 1) * 26 + 2} width={w} height="24" className="d-building" />
        ))}
        <text x="245" y="160" textAnchor="middle" className="d-strong">容積率 {coverage * floors}%</text>
      </svg>
      <label className="slider">
        <span>建物の広さ</span>
        <input type="range" min={30} max={80} step={10} value={coverage} onChange={(e) => setCoverage(Number(e.target.value))} />
      </label>
      <label className="slider">
        <span>階数 {floors}階</span>
        <input type="range" min={1} max={4} value={floors} onChange={(e) => setFloors(Number(e.target.value))} />
      </label>
    </>
  )
}
