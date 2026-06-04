import { header } from '../matchers'

import type { Detector } from '../../types/detector'
import { Categories } from '../../types/category'

export const vercelDetector: Detector = {
  name: 'Vercel',
  category: Categories.HOSTING,

  matches: [
    header('x-vercel-id', /.*/, {
      weight: 100,
      source: 'x-vercel-id',
    }),

    header('server', 'vercel', {
      weight: 80,
      source: 'server-vercel',
    }),
  ],
}
