import { html } from '../matchers'

import { Categories } from '../../types/category'
import type { Detector } from '../../types/detector'

export const svelteKitDetector: Detector = {
  name: 'SvelteKit',
  category: Categories.FRAMEWORK,

  matches: [
    html('/_app/immutable/', {
      weight: 80,
      source: 'immutable-assets',
    }),

    html('__SVELTEKIT', {
      weight: 100,
      source: 'sveltekit-runtime',
    }),
  ],
}
