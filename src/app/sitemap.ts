import type { MetadataRoute } from 'next';
import { getAllSubjectCodes } from '@/lib/subjects';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL ?? 'https://vustudyhub.vercel.app';

  const subjectRoutes = getAllSubjectCodes().map((code) => ({
    url: `${baseUrl}/subjects/${code}`,
    changeFrequency: 'weekly' as const,
    priority: 0.9,
  }));

  return [
    { url: baseUrl, changeFrequency: 'daily', priority: 1.0 },
    {
      url: `${baseUrl}/cgpa-calculator`,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    { url: `${baseUrl}/quiz`, changeFrequency: 'weekly', priority: 0.8 },
    ...subjectRoutes,
  ];
}