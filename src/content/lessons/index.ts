import { assetLessons } from './asset'
import { estateLessons } from './estate'
import { inheritLessons } from './inherit'
import { lifeLessons } from './life'
import { riskLessons } from './risk'
import { taxLessons } from './tax'

export const lessonSource = [...lifeLessons, ...riskLessons, ...assetLessons, ...taxLessons, ...estateLessons, ...inheritLessons]
