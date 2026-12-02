'use client';

import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import AdSlot from '@/components/AdSlot';
import type { Subject } from '@/types/subject';

interface McqQuizProps {
  subjects: Subject[];
}

export default function McqQuiz({ subjects }: McqQuizProps) {
  const searchParams = useSearchParams();
  const subjectsWithQuiz = subjects.filter((s) => s.mcqs.length > 0);

  const initialCode =
    searchParams.get('subject')?.toUpperCase() ||
    subjectsWithQuiz[0]?.code ||
    '';

  const [selectedCode, setSelectedCode] = useState(initialCode);
  const [selectedLecture, setSelectedLecture] = useState<string>('All');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    const paramCode = searchParams.get('subject')?.toUpperCase();
    if (paramCode && subjectsWithQuiz.some((s) => s.code === paramCode)) {
      setSelectedCode(paramCode);
      setSelectedLecture('All');
      setCurrentIndex(0);
      setSelectedOption(null);
      setScore(0);
      setFinished(false);
    }
  }, [searchParams, subjectsWithQuiz]);

  const activeSubject =
    subjectsWithQuiz.find((s) => s.code === selectedCode) ||
    subjectsWithQuiz[0];

  const availableLectures = useMemo(() => {
    if (!activeSubject) return [];
    const unique = Array.from(
      new Set(
        activeSubject.mcqs
          .map((q) => q.lecture)
          .filter((l): l is string => Boolean(l)),
      ),
    );
    return unique;
  }, [activeSubject]);

  const questions = useMemo(() => {
    if (!activeSubject) return [];
    if (selectedLecture === 'All') return activeSubject.mcqs;
    return activeSubject.mcqs.filter((q) => q.lecture === selectedLecture);
  }, [activeSubject, selectedLecture]);

  if (!activeSubject || questions.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-12 text-center text-sm text-stone-600">
        No MCQ quizzes available yet.
      </div>
    );
  }

  const currentQuestion = questions[currentIndex] || questions[0];

  const handleSelectSubject = (code: string) => {
    setSelectedCode(code);
    setSelectedLecture('All');
    setCurrentIndex(0);
    setSelectedOption(null);
    setScore(0);
    setFinished(false);
  };

  const handleSelectLecture = (lecture: string) => {
    setSelectedLecture(lecture);
    setCurrentIndex(0);
    setSelectedOption(null);
    setScore(0);
    setFinished(false);
  };

  const handleAnswer = (index: number) => {
    if (selectedOption !== null) return;
    setSelectedOption(index);
    if (index === currentQuestion.correctIndex) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 < questions.length) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
    } else {
      setFinished(true);
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setScore(0);
    setFinished(false);
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
      <div className="mb-6">
        <span className="inline-flex rounded-lg bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-800 ring-1 ring-emerald-200/70">
          Past Paper Practice Mode
        </span>
        <h1 className="mt-3 font-display text-3xl font-extrabold text-stone-900">
          VU Interactive MCQ Quiz
        </h1>
        <p className="mt-1.5 text-sm text-stone-600">
          Select a subject and lecture below to practice verified midterm &amp;
          final term MCQs.
        </p>
      </div>

      {/* Subject Selector Pills */}
      <div className="mb-4 flex gap-2 overflow-x-auto pb-2">
        {subjectsWithQuiz.map((s) => {
          const isActive = s.code === activeSubject.code;
          return (
            <button
              key={s.code}
              type="button"
              onClick={() => handleSelectSubject(s.code)}
              className={`shrink-0 rounded-xl px-4 py-2 font-mono text-xs font-bold transition ${
                isActive
                  ? 'bg-blue-700 text-white shadow-sm'
                  : 'border border-stone-200 bg-white text-stone-700 hover:border-blue-300'
              }`}
            >
              {s.code} ({s.mcqs.length})
            </button>
          );
        })}
      </div>

      {/* Lecture Filter Pills (only shows if lectures exist) */}
      {availableLectures.length > 0 && (
        <div className="mb-6 flex items-center gap-2 overflow-x-auto pb-2">
          <span className="shrink-0 text-xs font-semibold text-stone-500">
            Lecture:
          </span>
          {(['All', ...availableLectures] as const).map((lec) => {
            const isActive = selectedLecture === lec;
            return (
              <button
                key={lec}
                type="button"
                onClick={() => handleSelectLecture(lec)}
                className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                  isActive
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'border border-stone-200 bg-white text-stone-600 hover:border-emerald-300 hover:text-emerald-700'
                }`}
              >
                {lec === 'All' ? 'All Lectures' : lec}
              </button>
            );
          })}
        </div>
      )}

      {/* Quiz Card */}
      <div className="card-3d rounded-2xl border border-stone-200 bg-white p-6 sm:p-8">
        {finished ? (
          <div className="py-4 text-center">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-emerald-50 font-mono text-2xl font-extrabold text-emerald-700 ring-4 ring-emerald-100">
              {Math.round((score / questions.length) * 100)}%
            </div>
            <h2 className="mt-4 font-display text-2xl font-bold text-stone-900">
              Quiz Complete!
            </h2>
            <p className="mt-1 text-sm text-stone-600">
              You scored{' '}
              <span className="font-bold text-stone-900">{score}</span> out of{' '}
              <span className="font-bold text-stone-900">
                {questions.length}
              </span>{' '}
              in {activeSubject.code}
              {selectedLecture !== 'All' ? ` (${selectedLecture})` : ''}.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={handleRestart}
                className="rounded-xl bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-800"
              >
                Retake Quiz
              </button>
              <Link
                href={`/subjects/${activeSubject.code}`}
                className="rounded-xl border border-stone-200 bg-[#FAF9F6] px-5 py-2.5 text-sm font-semibold text-stone-800 hover:bg-stone-100"
              >
                Download {activeSubject.code} Past Papers →
              </Link>
            </div>
          </div>
        ) : (
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-stone-500">
              <span>
                Question {currentIndex + 1} of {questions.length}
              </span>
              <div className="flex items-center gap-2">
                {currentQuestion.lecture && (
                  <span className="rounded bg-blue-50 px-2 py-0.5 text-blue-800">
                    {currentQuestion.lecture}
                  </span>
                )}
                <span className="rounded bg-stone-100 px-2 py-0.5 text-stone-700">
                  {currentQuestion.examTerm}
                </span>
              </div>
            </div>

            <h2 className="mt-4 font-display text-lg font-bold leading-snug text-stone-900 sm:text-xl">
              {currentQuestion.question}
            </h2>

            <div className="mt-5 space-y-2.5">
              {currentQuestion.options.map((opt, idx) => {
                const isSelected = selectedOption === idx;
                const isCorrect = idx === currentQuestion.correctIndex;
                let style =
                  'border-stone-200 bg-[#FAF9F6] text-stone-800 hover:border-blue-400 hover:bg-blue-50/40';

                if (selectedOption !== null) {
                  if (isCorrect) {
                    style =
                      'border-emerald-500 bg-emerald-50 text-emerald-900 font-semibold';
                  } else if (isSelected && !isCorrect) {
                    style = 'border-red-400 bg-red-50 text-red-900';
                  } else {
                    style = 'border-stone-200 bg-stone-50 text-stone-400';
                  }
                }

                return (
                  <button
                    key={opt}
                    type="button"
                    disabled={selectedOption !== null}
                    onClick={() => handleAnswer(idx)}
                    className={`flex w-full items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm transition ${style}`}
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-white font-mono text-xs font-bold shadow-sm">
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <span>{opt}</span>
                  </button>
                );
              })}
            </div>

            {selectedOption !== null && (
              <div className="mt-5 rounded-xl border border-blue-100 bg-blue-50/70 p-4 text-xs leading-relaxed text-stone-700">
                <span className="font-bold text-blue-900">Explanation: </span>
                {currentQuestion.explanation}
              </div>
            )}

            <div className="mt-6 flex items-center justify-between border-t border-stone-100 pt-4">
              <span className="text-xs font-medium text-stone-500">
                Score: <strong className="text-stone-900">{score}</strong>
              </span>
              <button
                type="button"
                disabled={selectedOption === null}
                onClick={handleNext}
                className="rounded-xl bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-40"
              >
                {currentIndex + 1 === questions.length
                  ? 'Finish Quiz'
                  : 'Next Question →'}
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Ad Slot Below Quiz */}
      <div className="mt-6">
        <AdSlot slotName="subject-mid" format="banner" />
      </div>
    </div>
  );
}