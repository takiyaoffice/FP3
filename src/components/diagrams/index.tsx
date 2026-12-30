import type { ComponentType } from 'react'
import type { DiagramId } from '../../types/content'
import { BondSeesaw } from './BondSeesaw'
import { Coefficients } from './Coefficients'
import { CoverageRatio } from './CoverageRatio'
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

export function Diagram({ id, caption }: { id: DiagramId; caption: string }) {
  const Body = registry[id]
  return (
    <figure className="diagram">
      <Body />
      <figcaption>{caption}</figcaption>
    </figure>
  )
}
