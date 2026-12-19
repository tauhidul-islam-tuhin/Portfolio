import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: '/api/' },
      // Google AdSense crawler must be able to crawl every page it serves ads on.
      { userAgent: 'Mediapartners-Google', allow: '/' }
    ],
    sitemap: 'https://www.tauhid.me/sitemap.xml'
  };
}
