import { html, script } from '../matchers'

import type { Detector } from '../../types/detector'
import { Categories } from '../../types/category'

export const googleAnalyticsDetector: Detector = {
  name: 'Google Analytics',
  category: Categories.ANALYTICS,

  matches: [
    script(/googletagmanager\.com\/gtag\/js/, {
      weight: 100,
      source: 'gtag-js',
    }),

    html('G-', {
      weight: 30,
      source: 'ga4-id',
    }),
  ],
}
