import { scriptAttribute } from '../matchers'

import { Categories } from '../../types/category'
import type { Detector } from '../../types/detector'

export const plausibleDetector: Detector = {
  name: 'Plausible',
  category: Categories.ANALYTICS,

  matches: [
    scriptAttribute('data-rocket-src', /plausible/i, {
      weight: 100,
      source: 'plausible-script',
    }),

    scriptAttribute('src', /plausible/i, {
      weight: 100,
      source: 'plausible-script',
    }),
  ],
}
