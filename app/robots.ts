import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/', '/crm/', '/admin', '/portal', '/invoices', '/checkout'],
      },
    ],
    sitemap: 'https://mohsinshahzad.vercel.app/sitemap.xml',
  }
}
