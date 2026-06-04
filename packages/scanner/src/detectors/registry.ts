import { cloudflareDetector } from './definitions/cloudflare'
import { googleAnalyticsDetector } from './definitions/google-analytics'
import { googleTagManagerDetector } from './definitions/google-tag-manager'
import { nextDetector } from './definitions/next'
import { nuxtDetector } from './definitions/nuxt'
import { reactDetector } from './definitions/react'
import { shopifyDetector } from './definitions/shopify'
import { vercelDetector } from './definitions/vercel'
import { vueDetector } from './definitions/vue'
import { webflowDetector } from './definitions/webflow'
import { wordpressDetector } from './definitions/wordpress'
import { astroDetector } from './definitions/astro'
import { netlifyDetector } from './definitions/netlify'
import { plausibleDetector } from './definitions/plausible'
import { posthogDetector } from './definitions/posthog'
import { svelteKitDetector } from './definitions/sveltekit'
import { tailwindDetector } from './definitions/tailwind'
import { ghostDetector } from './definitions/ghost'
import { matomoDetector } from './definitions/matomo'
import { squarespaceDetector } from './definitions/squarespace'
import { umamiDetector } from './definitions/umami'
import { wixDetector } from './definitions/wix'

import type { Detector } from '../types/detector'

export const detectors: Detector[] = [
  wordpressDetector,

  nextDetector,
  nuxtDetector,
  reactDetector,
  vueDetector,

  shopifyDetector,
  webflowDetector,

  googleTagManagerDetector,
  googleAnalyticsDetector,

  cloudflareDetector,
  vercelDetector,

  astroDetector,
  svelteKitDetector,

  tailwindDetector,

  netlifyDetector,

  plausibleDetector,
  posthogDetector,

  ghostDetector,
  wixDetector,
  squarespaceDetector,

  umamiDetector,
  matomoDetector,
]
