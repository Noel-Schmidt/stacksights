import { html } from '../matchers'

import type { Detector } from '../../types/detector'
import { Categories } from '../../types/category'

export const vueDetector: Detector = {
  name: 'Vue.js',
  category: Categories.FRAMEWORK,

  matches: [
    html('__VUE__', {
      weight: 100,
      source: 'vue-global',
    }),

    html('data-v-', {
      weight: 50,
      source: 'vue-scope-id',
    }),
  ],
}
