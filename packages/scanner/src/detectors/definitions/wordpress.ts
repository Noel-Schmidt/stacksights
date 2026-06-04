import { html, meta } from '../matchers'

import type { Detector } from '../../types/detector'
import { Categories } from '../../types/category'

export const wordpressDetector: Detector = {
  name: 'WordPress',
  category: Categories.CMS,

  matches: [
    html('wp-content', {
      weight: 40,
      source: 'wp-content',
    }),

    html('wp-includes', {
      weight: 30,
      source: 'wp-includes',
    }),

    meta('generator', 'wordpress', {
      weight: 60,
      source: 'meta-generator',
    }),
  ],
}
