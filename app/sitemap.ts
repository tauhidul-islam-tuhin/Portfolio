import type { MetadataRoute } from 'next';
import { servicesData } from '@/lib/services-data';
import { caseStudiesData } from '@/lib/case-studies-data';
import { getAllPosts } from '@/lib/blog';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://www.tauhid.me';
  return [
    { url: base, changeFrequency: 'weekly', priority: 1 },
    ...servicesData.flatMap((s) => [
      {
        url: `${base}/services/${s.slug}`,
        changeFrequency: 'monthly' as const,
        priority: 0.8
      },
      {
        url: `${base}/services/${s.slug}/portfolio`,
        changeFrequency: 'weekly' as const,
        priority: 0.75
      }
    ]),
    ...caseStudiesData.map((c) => ({
      url: `${base}/case-studies/${c.slug}`,
      changeFrequency: 'monthly' as const,
      priority: 0.7
    })),
    { url: `${base}/blog`, changeFrequency: 'daily' as const, priority: 0.85 },
    { url: `${base}/about`, changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: `${base}/contact`, changeFrequency: 'monthly' as const, priority: 0.7 },
    { url: `${base}/privacy-policy`, changeFrequency: 'yearly' as const, priority: 0.4 },
    { url: `${base}/terms`, changeFrequency: 'yearly' as const, priority: 0.4 },
    { url: `${base}/disclaimer`, changeFrequency: 'yearly' as const, priority: 0.4 },
    ...getAllPosts().map((p) => ({
      url: `${base}/blog/${p.slug}`,
      lastModified: new Date(p.updated || p.date),
      changeFrequency: 'monthly' as const,
      priority: 0.75
    }))
  ];
}
