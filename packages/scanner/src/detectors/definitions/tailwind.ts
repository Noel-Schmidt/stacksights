import { Categories } from '../../types/category'
import type { Detector } from '../../types/detector'
import { html } from '../matchers'

export const tailwindDetector: Detector = {
  name: 'Tailwind CSS',
  category: Categories.FRAMEWORK,

  matches: [
    html('tailwindcss', {
      weight: 100,
      source: 'tailwindcss',
    }),

    html('sm:', {
      weight: 10,
      source: 'responsive-prefix',
    }),

    html('md:', {
      weight: 10,
      source: 'responsive-prefix',
    }),

    html('lg:', {
      weight: 10,
      source: 'responsive-prefix',
    }),
  ],
}
