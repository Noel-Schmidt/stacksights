import { scan } from './scan'

const urls = [
  // Frameworks
  'https://nextjs.org',
  'https://nuxt.com',
  'https://react.dev',
  'https://vuejs.org',
  'https://astro.build',
  'https://kit.svelte.dev',

  // CMS / Website Builder
  'https://wordpress.org',
  'https://shopify.com',
  'https://webflow.com',
  'https://wix.com',
  'https://squarespace.com',
  'https://ghost.org',

  // Analytics
  'https://plausible.io',
  'https://umami.is',
  'https://posthog.com',
  'https://matomo.org',

  // Hosting / CDN
  'https://vercel.com',
  'https://netlify.com',
  'https://cloudflare.com',

  // Real World
  'https://openai.com',
  'https://github.com',
  'https://reddit.com',
  'https://stripe.com',
  'https://linear.app',
  'https://raycast.com',
  'https://cal.com',
  'https://supabase.com',
  'https://railway.com',
  'https://clerk.com',
]

async function main() {
  for (const url of urls) {
    try {
      const result = await scan(url)

      console.log(`\n=== ${url} ===`)
      console.dir(result, {
        depth: null,
      })
    } catch (error) {
      console.error(`\nFailed to scan ${url}`)

      console.error(error)
    }
  }
}

main()
