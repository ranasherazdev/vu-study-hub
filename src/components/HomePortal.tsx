'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { filterSubjects } from '@/lib/subjects';
import type { Department, Subject } from '@/types/subject';

interface HomePortalProps {
  subjects: Subject[];
  departments: Department[];
}

export default function HomePortal({ subjects, departments }: HomePortalProps) {
  const [query, setQuery] = useState('');
  const [activeDept, setActiveDept] = useState<Department | 'All'>('All');

  const filteredSubjects = useMemo(
    () => filterSubjects(subjects, query, activeDept),
    [subjects, query, activeDept],
  );

  const totalResources = useMemo(
    () => subjects.reduce((sum, s) => sum + s.resources.length, 0),
    [subjects],
  );

  const totalMcqs = useMemo(
    () => subjects.reduce((sum, s) => sum + s.mcqs.length, 0),
    [subjects],
  );

  return (
    <div className="pb-10">
      {/* Hero Section with Subtle 3D Depth & Grid */}
      <section className="relative overflow-hidden border-b border-stone-200/80 bg-gradient-to-b from-[#FAF9F6] via-[#F4F2EC]/70 to-[#FAF9F6]">
        <div className="hero-grid pointer-events-none absolute inset-0 opacity-70" />
        <div className="pointer-events-none absolute -top-24 left-1/2 h-72 w-[38rem] -translate-x-1/2 rounded-full bg-blue-500/10 blur-3xl" />

        <div className="relative mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-blue-200/80 bg-white/90 px-3.5 py-1 text-xs font-semibold text-blue-700 shadow-sm backdrop-blur">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              Virtual University of Pakistan • Exam-Ready Portal
            </span>

            <h1 className="mt-5 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
              Handouts, Past Papers &{' '}
              <span className="bg-gradient-to-r from-blue-700 to-indigo-600 bg-clip-text text-transparent">
                VU Study Tools
              </span>
            </h1>

            <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
              Instant access to updated VU handouts, Moaaz & Waqar Siddhu solved
              past papers, official CGPA calculation, and interactive MCQ practice.
            </p>

            {/* 3D Elevated Search Bar */}
            <div className="mx-auto mt-8 max-w-2xl">
              <div className="group relative rounded-2xl border border-slate-200/90 bg-white p-1.5 shadow-[0_10px_30px_-10px_rgba(37,99,235,0.2)] transition-all focus-within:border-blue-500 focus-within:ring-4 focus-within:ring-blue-500/15">
                <div className="flex items-center gap-2">
                  <svg
                    className="ml-3 h-5 w-5 shrink-0 text-slate-400 group-focus-within:text-blue-600"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M21 21l-4.35-4.35m1.85-5.15a7 7 0 11-14 0 7 7 0 0114 0z"
                    />
                  </svg>
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search subject code or name (e.g., CS101, MGT201, Calculus)..."
                    className="w-full bg-transparent py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none sm:text-base"
                  />
                  {query && (
                    <button
                      type="button"
                      onClick={() => setQuery('')}
                      className="mr-1 rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-500 hover:bg-slate-100 hover:text-slate-800"
                    >
                      Clear
                    </button>
                  )}
                </div>
              </div>

              {/* Quick-Tap Popular Subject Chips */}
              <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs">
                <span className="font-medium text-slate-500">Popular:</span>
                {subjects.slice(0, 6).map((s) => (
                  <Link
                    key={s.code}
                    href={`/subjects/${s.code}`}
                    className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 font-mono font-semibold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-blue-300 hover:text-blue-700"
                  >
                    {s.code}
                  </Link>
                ))}
              </div>
            </div>

            {/* Compact Stats Strip */}
            <div className="mx-auto mt-8 grid max-w-lg grid-cols-3 gap-3">
              <div className="rounded-xl border border-slate-200/80 bg-white/80 p-3 shadow-sm backdrop-blur">
                <div className="font-display text-lg font-extrabold text-slate-900 sm:text-xl">
                  {subjects.length}+
                </div>
                <div className="text-[11px] font-medium text-slate-500">
                  VU Subjects
                </div>
              </div>
              <div className="rounded-xl border border-slate-200/80 bg-white/80 p-3 shadow-sm backdrop-blur">
                <div className="font-display text-lg font-extrabold text-blue-700 sm:text-xl">
                  {totalResources}+
                </div>
                <div className="text-[11px] font-medium text-slate-500">
                  Verified PDFs
                </div>
              </div>
              <div className="rounded-xl border border-slate-200/80 bg-white/80 p-3 shadow-sm backdrop-blur">
                <div className="font-display text-lg font-extrabold text-emerald-600 sm:text-xl">
                  {totalMcqs}+
                </div>
                <div className="text-[11px] font-medium text-slate-500">
                  Practice MCQs
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Tools Strip (3D Cards) */}
      <section className="mx-auto max-w-6xl px-4 pt-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <Link
            href="/cgpa-calculator"
            className="card-3d group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="inline-flex rounded-lg bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700">
                  Official VU Grading Scale
                </span>
                <h2 className="mt-3 font-display text-xl font-bold text-slate-900 group-hover:text-blue-700">
                  VU CGPA & GPA Calculator
                </h2>
                <p className="mt-1.5 text-sm text-slate-600">
                  Calculate semester GPA and cumulative CGPA instantly with
                  credit-hour weighting.
                </p>
              </div>
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-md">
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
              </div>
            </div>
            <div className="mt-4 inline-flex items-center text-sm font-semibold text-blue-700">
              Open Calculator →
            </div>
          </Link>

          <Link
            href="/quiz"
            className="card-3d group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="inline-flex rounded-lg bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
                  Midterm & Final Term
                </span>
                <h2 className="mt-3 font-display text-xl font-bold text-slate-900 group-hover:text-emerald-700">
                  Interactive MCQ Quiz Practice
                </h2>
                <p className="mt-1.5 text-sm text-slate-600">
                  Test your exam prep with solved past-paper MCQs and instant
                  answer explanations.
                </p>
              </div>
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-md">
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
            <div className="mt-4 inline-flex items-center text-sm font-semibold text-emerald-700">
              Start Practicing →
            </div>
          </Link>
        </div>
      </section>

      {/* Subject Directory with Department Filter Pills */}
      <section id="subjects" className="mx-auto max-w-6xl px-4 pt-12 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-display text-2xl font-bold text-slate-900">
              Browse Subjects
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Select a subject code to download handouts, past papers, and short notes.
            </p>
          </div>
          <span className="text-xs font-medium text-slate-500">
            Showing {filteredSubjects.length} of {subjects.length} subjects
          </span>
        </div>

        {/* Scrollable Department Pills */}
        <div className="mt-5 flex gap-2 overflow-x-auto pb-2">
          {(['All', ...departments] as const).map((dept) => {
            const isActive = activeDept === dept;
            return (
              <button
                key={dept}
                type="button"
                onClick={() => setActiveDept(dept)}
                className={`shrink-0 rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
                  isActive
                    ? 'bg-blue-700 text-white shadow-md shadow-blue-700/25'
                    : 'border border-slate-200 bg-white text-slate-600 hover:border-blue-300 hover:text-blue-700'
                }`}
              >
                {dept}
              </button>
            );
          })}
        </div>

        {/* 3D Subject Cards Grid */}
        {filteredSubjects.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
            <p className="text-sm font-semibold text-slate-800">
              No subjects matched &ldquo;{query}&rdquo;
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Try searching by code like CS101, MGT201, or switch department to All.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setActiveDept('All');
              }}
              className="mt-4 rounded-lg bg-blue-700 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-800"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredSubjects.map((subject) => (
              <Link
                key={subject.code}
                href={`/subjects/${subject.code}`}
                className="card-3d group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-lg bg-blue-50 px-2.5 py-1 font-mono text-xs font-bold text-blue-700 ring-1 ring-blue-200/70">
                      {subject.code}
                    </span>
                    <span className="text-xs font-medium text-slate-500">
                      {subject.creditHours} Cr. Hrs
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-lg font-bold text-slate-900 group-hover:text-blue-700">
                    {subject.title}
                  </h3>

                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-600">
                    {subject.overview}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3.5 text-xs">
                  <div className="flex items-center gap-3 text-slate-500">
                    <span className="font-medium text-slate-700">
                      {subject.resources.length} PDFs
                    </span>
                    <span>•</span>
                    <span>{subject.mcqs.length} MCQs</span>
                  </div>
                  <span className="font-semibold text-blue-700 transition-transform group-hover:translate-x-1">
                    Open →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}