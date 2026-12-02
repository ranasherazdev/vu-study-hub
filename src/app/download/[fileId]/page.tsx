import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import DownloadTimer from '@/components/DownloadTimer';
import { getAllFileIds, getResourceByFileId } from '@/lib/subjects';

interface DownloadPageProps {
  params: Promise<{ fileId: string }>;
}

export async function generateStaticParams() {
  return getAllFileIds().map((fileId) => ({ fileId }));
}

export async function generateMetadata({
  params,
}: DownloadPageProps): Promise<Metadata> {
  const { fileId } = await params;
  const resolved = getResourceByFileId(fileId);
  if (!resolved) return { title: 'File Not Found' };

  return {
    title: `Download ${resolved.resource.title}`,
    robots: {
      index: false,
      follow: false,
    },
  };
}

export default async function DownloadPage({ params }: DownloadPageProps) {
  const { fileId } = await params;
  const resolved = getResourceByFileId(fileId);

  if (!resolved) {
    notFound();
  }

  return (
    <DownloadTimer
      subject={resolved.subject}
      resource={resolved.resource}
      waitSeconds={8}
    />
  );
}