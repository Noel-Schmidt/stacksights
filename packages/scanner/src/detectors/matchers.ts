import type { MatchRule } from '../types/detector'

interface MatchOptions {
  weight?: number
  source?: string
}

export function html(value: string | RegExp, options?: MatchOptions): MatchRule {
  return {
    type: 'html',
    value,
    weight: options?.weight ?? 10,
    source: options?.source ?? (typeof value === 'string' ? value : value.toString()),
  }
}

export function script(value: string | RegExp, options?: MatchOptions): MatchRule {
  return {
    type: 'script',
    value,
    weight: options?.weight ?? 10,
    source: options?.source ?? (typeof value === 'string' ? value : value.toString()),
  }
}

export function scriptAttribute(
  key: string,
  value?: string | RegExp,
  options?: MatchOptions
): MatchRule {
  return {
    type: 'script-attribute',
    key,
    value: value ?? /.*/,
    weight: options?.weight ?? 10,
    source: options?.source ?? `script-attribute:${key}`,
  }
}

export function inlineScript(value: string | RegExp, options?: MatchOptions): MatchRule {
  return {
    type: 'inline-script',
    value,
    weight: options?.weight ?? 10,
    source: options?.source ?? (typeof value === 'string' ? value : value.toString()),
  }
}

export function meta(key: string, value: string | RegExp, options?: MatchOptions): MatchRule {
  return {
    type: 'meta',
    key,
    value,
    weight: options?.weight ?? 10,
    source: options?.source ?? `${key}:${typeof value === 'string' ? value : value.toString()}`,
  }
}

export function header(key: string, value: string | RegExp, options?: MatchOptions): MatchRule {
  return {
    type: 'header',
    key: key.toLowerCase(),
    value,
    weight: options?.weight ?? 10,
    source: options?.source ?? `${key}:${typeof value === 'string' ? value : value.toString()}`,
  }
}
