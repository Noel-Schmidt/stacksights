import { Categories } from '../../types/category'
import type { Detector } from '../../types/detector'
import { html, meta } from '../matchers'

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
