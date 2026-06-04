import { html, meta } from '../matchers'

import { Categories } from '../../types/category'
import type { Detector } from '../../types/detector'

export const ghostDetector: Detector = {
  name: 'Ghost',
  category: Categories.CMS,

  matches: [
    meta('generator', /ghost/i, {
      weight: 100,
      source: 'meta-generator',
    }),

    html('/ghost/', {
      weight: 60,
      source: 'ghost-assets',
    }),
  ],
}
