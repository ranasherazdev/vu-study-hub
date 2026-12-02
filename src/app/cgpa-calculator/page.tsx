import type { Metadata } from 'next';
import CgpaCalculator from '@/components/CgpaCalculator';

export const metadata: Metadata = {
  title: 'VU CGPA & GPA Calculator (Official Grading Scale)',
  description:
    'Calculate your Virtual University of Pakistan Semester GPA and Cumulative CGPA accurately using the official VU grading scale.',
  alternates: {
    canonical: '/cgpa-calculator',
  },
};

export default function CgpaCalculatorPage() {
  return <CgpaCalculator />;
}