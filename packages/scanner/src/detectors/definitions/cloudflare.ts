import { header } from '../matchers'

import type { Detector } from '../../types/detector'
import { Categories } from '../../types/category'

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
