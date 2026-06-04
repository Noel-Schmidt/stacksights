import { Categories } from '../../types/category'
import type { Detector } from '../../types/detector'
import { html, script } from '../matchers'

export const googleTagManagerDetector: Detector = {
  name: 'Google Tag Manager',
  category: Categories.MARKETING,

  matches: [
    script('googletagmanager.com', {
      weight: 100,
      source: 'googletagmanager.com',
    }),

    html('GTM-', {
      weight: 40,
      source: 'gtm-container-id',
    }),
  ],
}
