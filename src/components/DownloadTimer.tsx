'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import AdSlot from '@/components/AdSlot';
import type { StudyResource, Subject } from '@/types/subject';

interface DownloadTimerProps {
  subject: Subject;
  resource: StudyResource;
  waitSeconds?: number;
}

export default function DownloadTimer({
  subject,
  resource,
  waitSeconds = 8,
}: DownloadTimerProps) {
  const [secondsLeft, setSecondsLeft] = useState(waitSeconds);

  useEffect(() => {
    if (secondsLeft <= 0) return;
    const timer = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [secondsLeft]);

  const isReady = secondsLeft === 0;
  const progress = ((waitSeconds - secondsLeft) / waitSeconds) * 100;

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
      {/* Top Adsterra Banner Slot */}
      <div className="mb-6">
        <AdSlot slotName="download-top" format="banner" />
      </div>

      {/* Main Timer Card */}
      <div className="card-3d rounded-2xl border border-stone-200 bg-white p-6 text-center sm:p-8">
        <span className="inline-flex rounded-lg bg-blue-50 px-3 py-1 font-mono text-xs font-bold text-blue-800 ring-1 ring-blue-200/70">
          {subject.code} • {resource.category}
        </span>

        <h1 className="mt-4 font-display text-xl font-extrabold text-stone-900 sm:text-2xl">
          {resource.title}
        </h1>

        <p className="mt-2 text-xs text-stone-500">
          {resource.fileSize} • {resource.pages} Pages • Hosted on{' '}
          <span className="font-semibold text-stone-700">
            {resource.provider}
          </span>
        </p>

        {/* Countdown / Download Trigger */}
        <div className="my-7 flex flex-col items-center justify-center">
          {!isReady ? (
            <>
              <div className="relative flex h-24 w-24 items-center justify-center rounded-full bg-blue-50 ring-4 ring-blue-100">
                <span className="font-mono text-3xl font-extrabold text-blue-800">
                  {secondsLeft}s
                </span>
              </div>
              <p className="mt-4 text-sm font-medium text-stone-600">
                Preparing your verified direct PDF link...
              </p>
              <div className="mt-3 h-2 w-full max-w-xs overflow-hidden rounded-full bg-stone-200">
                <div
                  className="h-full rounded-full bg-blue-700 transition-all duration-1000 ease-linear"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </>
          ) : (
            <div className="space-y-3">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                ✓ Your download link is ready
              </div>
              <div>
                <a
                  href={resource.downloadUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-700 px-8 py-3.5 text-sm font-bold text-white shadow-md transition hover:-translate-y-0.5 hover:bg-blue-800"
                >
                  Download PDF Now ({resource.fileSize}) ↓
                </a>
              </div>
            </div>
          )}
        </div>

        {/* Internal Engagement Links */}
        <div className="flex flex-wrap items-center justify-center gap-4 border-t border-stone-100 pt-5 text-xs font-semibold">
          <Link
            href={`/subjects/${subject.code}`}
            className="text-stone-600 hover:text-blue-700 hover:underline"
          >
            ← Back to {subject.code} Files
          </Link>
          {subject.mcqs.length > 0 && (
            <Link
              href={`/quiz?subject=${subject.code}`}
              className="text-emerald-700 hover:underline"
            >
              Practice {subject.code} MCQs While Studying →
            </Link>
          )}
        </div>
      </div>

      {/* Bottom Adsterra Rectangle Slot */}
      <div className="mt-6">
        <AdSlot slotName="download-bottom" format="rectangle" />
      </div>
    </div>
  );
}