import { runDetectors } from './detectors'
import { fetchHtml } from './fetch/fetch-html'
import { extractSignals } from './signals/extract-signals'

import type { ScanResult } from './types/scan-result'

export async function scan(url: string): Promise<ScanResult> {
  const { html, headers } = await fetchHtml(url)

  const signals = extractSignals(html, headers)

  const technologies = runDetectors(signals)

  return {
    url,
    scannedAt: new Date(),
    technologies,
  }
}
