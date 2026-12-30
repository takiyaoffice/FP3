import { assetQuestions } from './asset'
import { estateQuestions } from './estate'
import { inheritQuestions } from './inherit'
import { lifeQuestions } from './life'
import { riskQuestions } from './risk'
import { taxQuestions } from './tax'

export const questionSource = [
  ...lifeQuestions, ...riskQuestions, ...assetQuestions, ...taxQuestions, ...estateQuestions, ...inheritQuestions,
]
