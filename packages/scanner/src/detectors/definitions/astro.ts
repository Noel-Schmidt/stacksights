import { html } from '../matchers'

import { Categories } from '../../types/category'
import type { Detector } from '../../types/detector'

export const astroDetector: Detector = {
  name: 'Astro',
  category: Categories.FRAMEWORK,

  matches: [
    html('/_astro/', {
      weight: 100,
      source: '_astro',
    }),

    html('astro-island', {
      weight: 100,
      source: 'astro-island',
    }),
  ],
}
