import { Categories } from '../../types/category'
import type { Detector } from '../../types/detector'
import { header, html } from '../matchers'

export const netlifyDetector: Detector = {
  name: 'Netlify',
  category: Categories.HOSTING,

  matches: [
    header('server', 'netlify', {
      weight: 100,
      source: 'server-netlify',
    }),

    html('netlify.app', {
      weight: 60,
      source: 'netlify-app',
    }),
  ],
}
