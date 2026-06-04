import { scriptAttribute } from '../matchers'

import { Categories } from '../../types/category'
import type { Detector } from '../../types/detector'

export const umamiDetector: Detector = {
  name: 'Umami',
  category: Categories.ANALYTICS,

  matches: [
    scriptAttribute('src', /umami/i, {
      weight: 100,
      source: 'umami-script',
    }),

    scriptAttribute('data-website-id', /.+/, {
      weight: 80,
      source: 'website-id',
    }),
  ],
}
