import type { Category } from './category'

export interface Detection {
  name: string
  category: Category

  confidence: number
  sources: string[]
}
