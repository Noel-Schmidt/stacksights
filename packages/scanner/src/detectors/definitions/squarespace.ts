import { html } from '../matchers'

import { Categories } from '../../types/category'
import type { Detector } from '../../types/detector'

export const squarespaceDetector: Detector = {
  name: 'Squarespace',
  category: Categories.CMS,

  matches: [
    html('static.squarespace.com', {
      weight: 100,
      source: 'squarespace-static',
    }),

    html('squarespace-cdn.com', {
      weight: 80,
      source: 'squarespace-cdn',
    }),
  ],
}
