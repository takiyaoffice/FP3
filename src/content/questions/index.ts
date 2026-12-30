import { assetQuestions } from './asset'
import { assetDrills } from './drills/asset'
import { estateDrills } from './drills/estate'
import { inheritDrills } from './drills/inherit'
import { lifeDrills } from './drills/life'
import { riskDrills } from './drills/risk'
import { taxDrills } from './drills/tax'
import { estateQuestions } from './estate'
import { inheritQuestions } from './inherit'
import { lifeQuestions } from './life'
import { riskQuestions } from './risk'
import { taxQuestions } from './tax'

export const questionSource = [
  ...lifeQuestions, ...riskQuestions, ...assetQuestions, ...taxQuestions, ...estateQuestions, ...inheritQuestions,
  ...lifeDrills, ...riskDrills, ...assetDrills, ...taxDrills, ...estateDrills, ...inheritDrills,
]
