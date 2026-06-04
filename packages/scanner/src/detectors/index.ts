import type { Detection } from '../types/detection'
import type { Detector, MatchRule } from '../types/detector'
import type { Signal } from '../types/signal'

import { detectors } from './registry'

function matchValue(input: string, matcher: string | RegExp): boolean {
  if (matcher instanceof RegExp) {
    return matcher.test(input)
  }

  return input.includes(matcher)
}

function matchesRule(signal: Signal, rule: MatchRule): boolean {
  switch (rule.type) {
    case 'html':
      return matchValue(signal.html, rule.value)

    case 'script':
      return signal.scripts.some((script) =>
        script.src ? matchValue(script.src, rule.value) : false
      )

    case 'meta': {
      if (!rule.key) {
        return false
      }

      const value = signal.meta[rule.key as keyof typeof signal.meta]

      if (!value) {
        return false
      }

      return matchValue(value, rule.value)
    }

    case 'header': {
      if (!rule.key) {
        return false
      }

      const value = signal.headers[rule.key]

      if (!value) {
        return false
      }

      return matchValue(value, rule.value)
    }

    case 'script-attribute':
      if (!rule.key) {
        return false
      }

      return signal.scripts.some((script) => {
        // @ts-ignore
        const attribute = script.attributes[rule.key]

        if (!attribute) {
          return false
        }

        return matchValue(attribute, rule.value)
      })

    default:
      return false
  }
}
function runDetector(detector: Detector, signal: Signal): Detection | null {
  const matchedSources: string[] = []

  const totalWeight = detector.matches.reduce((sum, match) => sum + match.weight, 0)

  let matchedWeight = 0

  for (const rule of detector.matches) {
    if (!matchesRule(signal, rule)) {
      continue
    }

    matchedWeight += rule.weight
    matchedSources.push(rule.source)
  }

  if (matchedWeight === 0) {
    return null
  }

  return {
    name: detector.name,
    category: detector.category,

    confidence: Number((matchedWeight / totalWeight).toFixed(2)),

    sources: matchedSources,
  }
}

export function runDetectors(signal: Signal): Detection[] {
  const results: Detection[] = []

  for (const detector of detectors) {
    const detection = runDetector(detector, signal)

    if (detection) {
      results.push(detection)
    }
  }

  return results
}
