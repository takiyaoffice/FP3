import { ArrowLeft, ArrowRight } from 'lucide-react'
import { useState } from 'react'
import { Segment } from '../ui'

const scenes = {
  lump: { left: '今の元本', right: '将来の合計額', go: '終価係数', back: '現価係数' },
  save: { left: '毎年の積立額', right: '将来の合計額', go: '年金終価係数', back: '減債基金係数' },
  draw: { left: '毎年の受取額', right: '今必要な元本', go: '年金現価係数', back: '資本回収係数' },
}
type Scene = keyof typeof scenes

export function Coefficients() {
  const [scene, setScene] = useState<Scene>('lump')
  const s = scenes[scene]
  return (
    <>
      <Segment label="場面" value={scene} onChange={setScene} options={[['lump', '一括で預ける'], ['save', '積み立てる'], ['draw', '取り崩す']]} />
      <div className="coef">
        <div className="coef-box">{s.left}</div>
        <div className="coef-arrows">
          <span>
            <b>{s.go}</b>
            <ArrowRight size={28} aria-label="をかけると右へ" />
          </span>
          <span>
            <ArrowLeft size={28} aria-label="をかけると左へ" />
            <b>{s.back}</b>
          </span>
        </div>
        <div className="coef-box">{s.right}</div>
      </div>
    </>
  )
}
