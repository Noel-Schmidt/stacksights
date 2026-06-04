import type { Detection } from './detection'

export interface ScanResult {
  url: string
  scannedAt: Date
  technologies: Detection[]
}
