'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-stone-200 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="font-display text-lg font-bold tracking-tight text-stone-900 whitespace-nowrap shrink-0"
        >
          VU Study Hub
        </Link>

        {/* Desktop Nav */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-stone-600"
        >
          <Link href="/#subjects" className="hover:text-stone-900 hover:underline underline-offset-8">
            Subjects
          </Link>
          <Link href="/cgpa-calculator" className="hover:text-stone-900 hover:underline underline-offset-8">
            CGPA Calculator
          </Link>
          <Link href="/quiz" className="hover:text-stone-900 hover:underline underline-offset-8">
            MCQ Practice
          </Link>
          <Link href="/cgpa-calculator#scale" className="hover:text-stone-900 hover:underline underline-offset-8">
            Grading Scale
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/quiz"
            className="inline-flex items-center justify-center rounded-lg bg-blue-700 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-800 sm:px-4 sm:text-sm whitespace-nowrap shrink-0"
          >
            Start Practice
          </Link>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-label="Toggle menu"
            className="inline-flex items-center justify-center rounded-lg border border-stone-200 p-2 text-stone-700 hover:bg-stone-100 md:hidden"
          >
            {open ? (
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {open && (
        <nav className="border-t border-stone-200 bg-white px-4 py-3 md:hidden">
          <div className="flex flex-col space-y-2 text-sm font-medium text-stone-700">
            <Link href="/#subjects" onClick={() => setOpen(false)} className="rounded-lg px-3 py-2 hover:bg-stone-100">
              Subjects
            </Link>
            <Link href="/cgpa-calculator" onClick={() => setOpen(false)} className="rounded-lg px-3 py-2 hover:bg-stone-100">
              CGPA Calculator
            </Link>
            <Link href="/quiz" onClick={() => setOpen(false)} className="rounded-lg px-3 py-2 hover:bg-stone-100">
              MCQ Practice
            </Link>
            <Link href="/cgpa-calculator#scale" onClick={() => setOpen(false)} className="rounded-lg px-3 py-2 hover:bg-stone-100">
              Grading Scale
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}