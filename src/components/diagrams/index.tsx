import type { ComponentType } from 'react'
import type { DiagramId, DiagramSpec } from '../../types/content'
import { BondSeesaw } from './BondSeesaw'
import { Coefficients } from './Coefficients'
import { CoverageRatio } from './CoverageRatio'
import { Compare, Flow, Layers, Timeline } from './generic'
import { InsuranceTypes } from './InsuranceTypes'
import { LegalShare } from './LegalShare'
import { TaxFlow } from './TaxFlow'

const registry: Record<DiagramId, ComponentType> = {
  coefficients: Coefficients,
  'insurance-types': InsuranceTypes,
  'bond-seesaw': BondSeesaw,
  'tax-flow': TaxFlow,
  'coverage-ratio': CoverageRatio,
  'legal-share': LegalShare,
}

function Body({ spec }: { spec: DiagramSpec }) {
  if ('id' in spec) {
    const Special = registry[spec.id]
    return <Special />
  }
  switch (spec.kind) {
    case 'flow':
      return <Flow steps={spec.steps} />
    case 'compare':
      return <Compare items={spec.items} />
    case 'timeline':
      return <Timeline points={spec.points} />
    case 'layers':
      return <Layers layers={spec.layers} />
  }
}

export function Diagram({ spec }: { spec: DiagramSpec }) {
  return (
    <figure className="diagram">
      <Body spec={spec} />
      <figcaption>{spec.caption}</figcaption>
    </figure>
  )
}
