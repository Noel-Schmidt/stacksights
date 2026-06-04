import { header, html, inlineScript } from '../matchers'

import type { Detector } from '../../types/detector'
import { Categories } from '../../types/category'

export const nextDetector: Detector = {
  name: 'Next.js',
  category: Categories.FRAMEWORK,

  matches: [
    html('__NEXT_DATA__', {
      weight: 70,
      source: '__NEXT_DATA__',
    }),

    html('/_next/static/', {
      weight: 50,
      source: '_next-static',
    }),

    html('/_next/image', {
      weight: 30,
      source: '_next-image',
    }),

    inlineScript('__NEXT_DATA__', {
      weight: 100,
      source: 'inline-next-data',
    }),

    header('x-powered-by', 'Next.js', {
      weight: 100,
      source: 'x-powered-by',
    }),
  ],
}
