import { html } from '../matchers'

import { Categories } from '../../types/category'
import type { Detector } from '../../types/detector'

export const matomoDetector: Detector = {
  name: 'Matomo',
  category: Categories.ANALYTICS,

  matches: [
    html('_paq.push', {
      weight: 100,
      source: '_paq',
    }),
  ],
}
