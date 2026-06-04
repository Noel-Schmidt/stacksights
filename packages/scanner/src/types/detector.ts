import type { Category } from './category'

export type MatchType = 'html' | 'meta' | 'header' | 'script' | 'script-attribute' | 'inline-script'

export interface MatchRule {
  type: MatchType

  weight: number

  source: string

  value: string | RegExp

  key?: string
}

export interface Detector {
  name: string
  category: Category

  matches: MatchRule[]
}
