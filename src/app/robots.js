import { siteConfig } from './site-config'

export default function robots() {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/dashboard/', '/api/'],
    },
    sitemap: `${siteConfig.url}/sitemap.xml`,
  }
}
