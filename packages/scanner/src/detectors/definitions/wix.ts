import { html } from '../matchers'

import { Categories } from '../../types/category'
import type { Detector } from '../../types/detector'

export const wixDetector: Detector = {
  name: 'Wix',
  category: Categories.CMS,

  matches: [
    html('wixstatic.com', {
      weight: 100,
      source: 'wixstatic',
    }),

    html('wix-image', {
      weight: 50,
      source: 'wix-image',
    }),
  ],
}
