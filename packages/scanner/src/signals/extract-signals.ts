import * as cheerio from 'cheerio'

import type { ScriptSignal } from '../types/script'
import type { Signal } from '../types/signal'

export function extractSignals(html: string, headers: Record<string, string> = {}): Signal {
  const $ = cheerio.load(html)

  const scripts: ScriptSignal[] = $('script')
    .map((_, element) => {
      const attributes: Record<string, string> = {}

      for (const [key, value] of Object.entries(element.attribs ?? {})) {
        attributes[key] = value
      }

      return {
        src: $(element).attr('src'),
        content: $(element).html() ?? undefined,
        attributes,
      }
    })
    .get()

  const inlineScripts = $('script:not([src])')
    .map((_, element) => $(element).html() ?? '')
    .get()
    .filter(Boolean)

  const generator =
    $('meta[name="generator"]').attr('content') ?? $('meta[name="Generator"]').attr('content')

  return {
    html,
    scripts,
    inlineScripts,
    meta: {
      generator,
    },
    headers,
  }
}
