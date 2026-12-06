import type { Metadata } from 'next';
import Link from 'next/link';
import { DM_Sans, IBM_Plex_Mono, Plus_Jakarta_Sans } from 'next/font/google';
import { getAllSubjects } from '@/lib/subjects';
import './globals.css';
import Navbar from '@/components/Navbar';
import CustomCursor from '@/components/CustomCursor';
const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-display',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-sans',
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-mono',
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'https://vustudyhub.vercel.app'),
  title: {
    default: 'VU Study Hub — Virtual University Handouts, Past Papers & CGPA Calculator',
    template: '%s | VU Study Hub',
  },
  description:
    'Zero-database study portal for Virtual University of Pakistan students. Download verified handouts and past papers, calculate official VU CGPA, and practice MCQs.',
  openGraph: {
    type: 'website',
    siteName: 'VU Study Hub',
    locale: 'en_PK',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const subjects = getAllSubjects();

  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${dmSans.variable} ${ibmPlexMono.variable}`}
    >
      <body className="flex min-h-screen flex-col bg-[#FAF9F6] font-sans text-slate-900 antialiased">
        {/* Sticky Navbar */}
        <CustomCursor />
       <Navbar />

        <main className="flex-1">{children}</main>

        {/* Footer */}
        <footer className="mt-20 border-t border-slate-200 bg-white">
          <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
              <div className="md:col-span-5">
                <Link href="/" className="font-display text-lg font-bold text-slate-900">
                  VU Study Hub
                </Link>
                <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-600">
                  Independent study portal for Virtual University of Pakistan students with
                  verified handouts, past papers, official CGPA calculation, and MCQ practice.
                </p>
              </div>

              <div className="md:col-span-4">
                <h2 className="text-sm font-semibold text-slate-900">Popular Subjects</h2>
                <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-slate-600">
                  {subjects.map((subject) => (
                    <li key={subject.code}>
                      <Link href={`/subjects/${subject.code}`} className="hover:text-blue-700 hover:underline underline-offset-4">
                        <span className="font-mono font-medium text-slate-800">{subject.code}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="md:col-span-3">
                <h2 className="text-sm font-semibold text-slate-900">Student Tools</h2>
                <ul className="mt-3 space-y-2 text-sm text-slate-600">
                  <li><Link href="/#subjects" className="hover:text-blue-700 hover:underline underline-offset-4">Subject Directory</Link></li>
                  <li><Link href="/cgpa-calculator" className="hover:text-blue-700 hover:underline underline-offset-4">VU CGPA Calculator</Link></li>
                  <li><Link href="/quiz" className="hover:text-blue-700 hover:underline underline-offset-4">MCQ Practice Mode</Link></li>
                </ul>
              </div>
            </div>

            <div className="mt-10 border-t border-slate-200 pt-6 text-xs text-slate-500">
              © 2026 VU Study Hub. Independent student resource — not officially affiliated with Virtual University of Pakistan.
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
