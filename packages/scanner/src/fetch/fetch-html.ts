import type { FetchResult } from '../types/fetch-result'

export async function fetchHtml(url: string): Promise<FetchResult> {
  const response = await fetch(url, {
    headers: {
      'User-Agent': 'Stacksights/0.0.1',
    },
  })

  if (!response.ok) {
    throw new Error(`Failed to fetch "${url}" (${response.status} ${response.statusText})`)
  }

  const headers: Record<string, string> = {}

  response.headers.forEach((value, key) => {
    headers[key.toLowerCase()] = value
  })

  return {
    html: await response.text(),
    headers,
  }
}
