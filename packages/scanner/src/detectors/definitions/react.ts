import { html, script } from '../matchers'

import type { Detector } from '../../types/detector'
import { Categories } from '../../types/category'

export const reactDetector: Detector = {
  name: 'React',
  category: Categories.FRAMEWORK,

  matches: [
    html('__REACT_DEVTOOLS_GLOBAL_HOOK__', {
      weight: 100,
      source: 'react-devtools-hook',
    }),

    html('data-reactroot', {
      weight: 80,
      source: 'data-reactroot',
    }),

    html('data-reactid', {
      weight: 60,
      source: 'data-reactid',
    }),

    script(/react(\.production|\.development)?(\.min)?\.js/i, {
      weight: 80,
      source: 'react-script',
    }),

    script(/react-dom(\.production|\.development)?(\.min)?\.js/i, {
      weight: 80,
      source: 'react-dom-script',
    }),
  ],
}
