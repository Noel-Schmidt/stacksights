import { Categories } from '../../types/category'
import type { Detector } from '../../types/detector'
import { header } from '../matchers'

export const cloudflareDetector: Detector = {
  name: 'Cloudflare',
  category: Categories.CDN,

  matches: [
    header('server', 'cloudflare', {
      weight: 100,
      source: 'server-header',
    }),

    header('cf-cache-status', '', {
      weight: 100,
      source: 'cf-cache-status',
    }),

    header('cf-ray', '', {
      weight: 100,
      source: 'cf-ray',
    }),
  ],
}
