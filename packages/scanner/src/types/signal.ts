import type { ScriptSignal } from './script'

export interface Signal {
  html: string

  scripts: ScriptSignal[]

  inlineScripts: string[]

  meta: {
    generator?: string
  }

  headers: Record<string, string>
}
