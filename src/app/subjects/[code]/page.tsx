import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import AdSlot from '@/components/AdSlot';
import {
  getAllSubjectCodes,
  getSubjectByCode,
  groupResourcesByCategory,
} from '@/lib/subjects';

interface SubjectPageProps {
  params: Promise<{ code: string }>;
}

export async function generateStaticParams() {
  return getAllSubjectCodes().map((code) => ({ code }));
}

export async function generateMetadata({
  params,
}: SubjectPageProps): Promise<Metadata> {
  const { code } = await params;
  const subject = getSubjectByCode(code);
  if (!subject) return { title: 'Subject Not Found' };

  return {
    title: `${subject.code} Past Papers & Highlighted Handouts PDF`,
    description: `Download ${subject.code} (${subject.title}) updated VU handouts, Moaaz & Waqar Siddhu solved midterm and final term past papers PDF, and practice online MCQs.`,
    alternates: {
      canonical: `/subjects/${subject.code}`,
    },
  };
}

export default async function SubjectPage({ params }: SubjectPageProps) {
  const { code } = await params;
  const subject = getSubjectByCode(code);

  if (!subject) {
    notFound();
  }

  const groupedResources = groupResourcesByCategory(subject.resources);

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Breadcrumb */}
      <nav className="mb-5 flex items-center gap-2 text-xs font-medium text-stone-500">
        <Link href="/" className="hover:text-blue-700 hover:underline">
          Home
        </Link>
        <span>/</span>
        <Link href="/#subjects" className="hover:text-blue-700 hover:underline">
          Subjects
        </Link>
        <span>/</span>
        <span className="font-mono font-semibold text-stone-800">
          {subject.code}
        </span>
      </nav>

      {/* Subject Hero Card */}
      <section className="card-3d rounded-2xl border border-stone-200 bg-white p-6 sm:p-8">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="rounded-lg bg-blue-50 px-3 py-1 font-mono text-xs font-bold text-blue-800 ring-1 ring-blue-200/70">
            {subject.code}
          </span>
          <span className="rounded-lg bg-stone-100 px-2.5 py-1 text-xs font-medium text-stone-700">
            {subject.department}
          </span>
          <span className="text-xs text-stone-500">
            {subject.creditHours} Credit Hours • Semester {subject.semester}
          </span>
        </div>

        <h1 className="mt-4 font-display text-2xl font-extrabold tracking-tight text-stone-900 sm:text-4xl">
          {subject.code} – {subject.title}
        </h1>

        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-stone-600 sm:text-base">
          {subject.overview}
        </p>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-stone-100 pt-5">
          <div className="text-xs text-stone-500">
            Course Instructor:{' '}
            <span className="font-semibold text-stone-800">
              {subject.instructor}
            </span>
          </div>

          {subject.mcqs.length > 0 && (
            <Link
              href={`/quiz?subject=${subject.code}`}
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-emerald-700"
            >
              Practice {subject.code} MCQs ({subject.mcqs.length}) →
            </Link>
          )}
        </div>
      </section>

      {/* Mid Ad Slot */}
      <div className="my-6">
        <AdSlot slotName="subject-mid" format="banner" />
      </div>

      {/* Categorized PDF Resources */}
      <div className="space-y-8">
        {groupedResources.map(({ category, items }) => (
          <section key={category} className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-bold text-stone-900 sm:text-xl">
                {category}
              </h2>
              <span className="text-xs font-medium text-stone-500">
                {items.length} {items.length === 1 ? 'File' : 'Files'}
              </span>
            </div>

            <div className="space-y-3">
              {items.map((file) => (
                <div
                  key={file.fileId}
                  className="card-3d flex flex-col justify-between gap-4 rounded-2xl border border-stone-200 bg-white p-5 sm:flex-row sm:items-center"
                >
                  <div className="min-w-0">
                    <h3 className="font-display text-base font-bold text-stone-900">
                      {file.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-stone-600">
                      {file.description}
                    </p>
                    <div className="mt-2.5 flex flex-wrap items-center gap-2 text-[11px] font-medium text-stone-500">
                      <span className="rounded bg-stone-100 px-2 py-0.5 text-stone-700">
                        {file.fileSize}
                      </span>
                      <span>{file.pages} Pages</span>
                      <span>•</span>
                      <span>Server: {file.provider}</span>
                      <span>•</span>
                      <span>Updated {file.updatedAt}</span>
                    </div>
                  </div>

                  <Link
                    href={`/download/${file.fileId}`}
                    className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-blue-800"
                  >
                    Download PDF
                  </Link>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>

      {/* Syllabus Topics (SEO & Study Guide Value) */}
      <section className="mt-10 rounded-2xl border border-stone-200 bg-white p-6">
        <h2 className="font-display text-lg font-bold text-stone-900">
          {subject.code} Key Syllabus Topics
        </h2>
        <p className="mt-1 text-xs text-stone-500">
          Core exam modules covered in Virtual University midterm and final term papers:
        </p>
        <ul className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {subject.syllabusTopics.map((topic, index) => (
            <li
              key={topic}
              className="flex items-start gap-2.5 rounded-xl bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-stone-700"
            >
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-blue-100 font-mono text-[11px] font-bold text-blue-800">
                {index + 1}
              </span>
              <span>{topic}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}