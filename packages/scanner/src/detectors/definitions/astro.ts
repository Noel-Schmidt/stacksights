import { Categories } from '../../types/category'
import type { Detector } from '../../types/detector'
import { html } from '../matchers'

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
