import { html, inlineScript } from '../matchers'

import type { Detector } from '../../types/detector'
import { Categories } from '../../types/category'

export const nuxtDetector: Detector = {
  name: 'Nuxt',
  category: Categories.FRAMEWORK,

  matches: [
    html('__NUXT__', {
      weight: 80,
      source: '__NUXT__',
    }),

    html('/_nuxt/', {
      weight: 70,
      source: '_nuxt',
    }),

    inlineScript('__NUXT__', {
      weight: 100,
      source: 'inline-nuxt',
    }),
  ],
}
