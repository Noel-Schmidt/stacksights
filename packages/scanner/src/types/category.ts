export const Categories = {
  FRAMEWORK: 'framework',
  CMS: 'cms',
  ANALYTICS: 'analytics',
  HOSTING: 'hosting',
  CDN: 'cdn',
  ECOMMERCE: 'ecommerce',
  MARKETING: 'marketing',
} as const

export type Category = (typeof Categories)[keyof typeof Categories]
