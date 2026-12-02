import { Suspense } from 'react';
import type { Metadata } from 'next';
import McqQuiz from '@/components/McqQuiz';
import { getAllSubjects } from '@/lib/subjects';

export const metadata: Metadata = {
  title: 'VU Online MCQ Quiz Practice (Past Papers)',
  description:
    'Practice Virtual University midterm and final term solved MCQs online with instant explanations.',
  alternates: {
    canonical: '/quiz',
  },
};

export default function QuizPage() {
  const subjects = getAllSubjects();

  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-3xl px-4 py-12 text-center text-sm text-stone-500">
          Loading quiz...
        </div>
      }
    >
      <McqQuiz subjects={subjects} />
    </Suspense>
  );
}