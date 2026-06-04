import { Categories } from '../../types/category'
import type { Detector } from '../../types/detector'
import { html, script } from '../matchers'

export const posthogDetector: Detector = {
  name: 'PostHog',
  category: Categories.ANALYTICS,

  matches: [
    script('posthog', {
      weight: 100,
      source: 'posthog-script',
    }),

    html('posthog.com', {
      weight: 40,
      source: 'posthog-domain',
    }),
  ],
}
