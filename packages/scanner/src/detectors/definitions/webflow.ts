import { html, meta } from '../matchers'

import type { Detector } from '../../types/detector'
import { Categories } from '../../types/category'

export const webflowDetector: Detector = {
  name: 'Webflow',
  category: Categories.CMS,

  matches: [
    html('w-webflow', {
      weight: 60,
      source: 'w-webflow',
    }),

    meta('generator', 'webflow', {
      weight: 100,
      source: 'meta-generator',
    }),
  ],
}
