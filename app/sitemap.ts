import type { MetadataRoute } from 'next';
import { servicesData } from '@/lib/services-data';
import { caseStudiesData } from '@/lib/case-studies-data';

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
    }))
  ];
}
