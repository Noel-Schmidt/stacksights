import { html, meta } from '../matchers'

import type { Detector } from '../../types/detector'
import { Categories } from '../../types/category'

export const shopifyDetector: Detector = {
  name: 'Shopify',
  category: Categories.ECOMMERCE,

  matches: [
    html('cdn.shopify.com', {
      weight: 60,
      source: 'cdn.shopify.com',
    }),

    html('shopify-payment-button', {
      weight: 70,
      source: 'shopify-payment-button',
    }),

    html('Shopify.theme', {
      weight: 80,
      source: 'Shopify.theme',
    }),

    meta('generator', 'shopify', {
      weight: 100,
      source: 'meta-generator',
    }),
  ],
}
