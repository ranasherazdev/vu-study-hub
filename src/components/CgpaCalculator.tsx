'use client';

import { useMemo, useState } from 'react';

interface CourseRow {
  id: number;
  name: string;
  credits: number;
  grade: string;
}

const VU_GRADING_SCALE = [
  { grade: 'A+', gp: 4.0, range: '90% – 100%', remarks: 'Outstanding' },
  { grade: 'A', gp: 4.0, range: '85% – 89%', remarks: 'Excellent' },
  { grade: 'A-', gp: 3.66, range: '80% – 84%', remarks: 'Very Good' },
  { grade: 'B+', gp: 3.33, range: '75% – 79%', remarks: 'Good' },
  { grade: 'B', gp: 3.0, range: '71% – 74%', remarks: 'Above Average' },
  { grade: 'B-', gp: 2.66, range: '68% – 70%', remarks: 'Average' },
  { grade: 'C+', gp: 2.33, range: '64% – 67%', remarks: 'Satisfactory' },
  { grade: 'C', gp: 2.0, range: '61% – 63%', remarks: 'Pass' },
  { grade: 'C-', gp: 1.66, range: '58% – 60%', remarks: 'Marginal' },
  { grade: 'D', gp: 1.0, range: '50% – 57%', remarks: 'Minimum Pass' },
  { grade: 'F', gp: 0.0, range: 'Below 50%', remarks: 'Fail' },
];

const GRADE_POINTS: Record<string, number> = Object.fromEntries(
  VU_GRADING_SCALE.map((item) => [item.grade, item.gp]),
);

export default function CgpaCalculator() {
  const [courses, setCourses] = useState<CourseRow[]>([
    { id: 1, name: 'CS101', credits: 3, grade: 'A' },
    { id: 2, name: 'ENG101', credits: 3, grade: 'B+' },
    { id: 3, name: 'MTH101', credits: 3, grade: 'B' },
    { id: 4, name: 'MGT201', credits: 3, grade: 'A-' },
  ]);

  const [prevCgpa, setPrevCgpa] = useState('');
  const [prevCredits, setPrevCredits] = useState('');

  const addCourse = () => {
    setCourses((prev) => [
      ...prev,
      { id: Date.now(), name: '', credits: 3, grade: 'B' },
    ]);
  };

  const removeCourse = (id: number) => {
    if (courses.length <= 1) return;
    setCourses((prev) => prev.filter((c) => c.id !== id));
  };

  const updateCourse = (
    id: number,
    field: keyof Omit<CourseRow, 'id'>,
    value: string | number,
  ) => {
    setCourses((prev) =>
      prev.map((c) => (c.id === id ? { ...c, [field]: value } : c)),
    );
  };

  const resetAll = () => {
    setCourses([{ id: 1, name: 'Subject 1', credits: 3, grade: 'A' }]);
    setPrevCgpa('');
    setPrevCredits('');
  };

  const results = useMemo(() => {
    let semCredits = 0;
    let semPoints = 0;

    for (const c of courses) {
      const cr = Number(c.credits) || 0;
      const gp = GRADE_POINTS[c.grade] ?? 0;
      semCredits += cr;
      semPoints += cr * gp;
    }

    const semesterGpa = semCredits > 0 ? semPoints / semCredits : 0;

    const pCgpa = parseFloat(prevCgpa);
    const pCredits = parseFloat(prevCredits);
    const hasPrev =
      !Number.isNaN(pCgpa) &&
      !Number.isNaN(pCredits) &&
      pCgpa >= 0 &&
      pCgpa <= 4 &&
      pCredits > 0;

    const totalCredits = hasPrev ? pCredits + semCredits : semCredits;
    const totalPoints = hasPrev ? pCgpa * pCredits + semPoints : semPoints;
    const cumulativeCgpa = totalCredits > 0 ? totalPoints / totalCredits : 0;

    return {
      semCredits,
      semesterGpa: semesterGpa.toFixed(2),
      totalCredits,
      cumulativeCgpa: cumulativeCgpa.toFixed(2),
      hasPrev,
    };
  }, [courses, prevCgpa, prevCredits]);

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8">
        <span className="inline-flex rounded-lg bg-blue-50 px-3 py-1 text-xs font-bold text-blue-800 ring-1 ring-blue-200/70">
          Official VU Grading System
        </span>
        <h1 className="mt-3 font-display text-3xl font-extrabold text-stone-900 sm:text-4xl">
          VU CGPA & Semester GPA Calculator
        </h1>
        <p className="mt-2 text-sm text-stone-600">
          Enter your current semester subjects and optional previous CGPA to
          calculate your exact Virtual University GPA instantly.
        </p>
      </div>

      {/* Live Result Summary Card */}
      <div className="card-3d mb-6 grid grid-cols-2 gap-4 rounded-2xl border border-stone-200 bg-white p-5 sm:grid-cols-3 sm:p-6">
        <div>
          <div className="text-xs font-semibold uppercase tracking-wider text-stone-500">
            Semester GPA
          </div>
          <div className="mt-1 font-mono text-3xl font-extrabold text-blue-800 sm:text-4xl">
            {results.semesterGpa}
          </div>
          <div className="mt-1 text-xs text-stone-500">
            {results.semCredits} Credit Hours
          </div>
        </div>

        <div>
          <div className="text-xs font-semibold uppercase tracking-wider text-stone-500">
            Cumulative CGPA
          </div>
          <div className="mt-1 font-mono text-3xl font-extrabold text-emerald-700 sm:text-4xl">
            {results.cumulativeCgpa}
          </div>
          <div className="mt-1 text-xs text-stone-500">
            {results.totalCredits} Total Credits
          </div>
        </div>

        <div className="col-span-2 flex items-center justify-end gap-2 sm:col-span-1">
          <button
            type="button"
            onClick={resetAll}
            className="rounded-xl border border-stone-200 bg-[#FAF9F6] px-4 py-2 text-xs font-semibold text-stone-700 transition hover:bg-stone-100"
          >
            Reset
          </button>
        </div>
      </div>

      {/* Current Semester Courses */}
      <div className="card-3d rounded-2xl border border-stone-200 bg-white p-5 sm:p-6">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-display text-lg font-bold text-stone-900">
            Current Semester Courses
          </h2>
          <button
            type="button"
            onClick={addCourse}
            className="rounded-xl bg-blue-700 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-blue-800"
          >
            + Add Subject
          </button>
        </div>

        <div className="space-y-3">
          {courses.map((course, idx) => (
            <div
              key={course.id}
              className="grid grid-cols-12 items-center gap-2 rounded-xl border border-stone-200/80 bg-[#FAF9F6] p-3 sm:gap-3"
            >
              <input
                type="text"
                value={course.name}
                onChange={(e) => updateCourse(course.id, 'name', e.target.value)}
                placeholder={`Subject ${idx + 1} (e.g., CS101)`}
                className="col-span-12 rounded-lg border border-stone-200 bg-white px-3 py-2 text-sm text-stone-900 focus:border-blue-600 focus:outline-none sm:col-span-5"
              />

              <select
                value={course.credits}
                onChange={(e) =>
                  updateCourse(course.id, 'credits', Number(e.target.value))
                }
                aria-label="Credit Hours"
                className="col-span-5 rounded-lg border border-stone-200 bg-white px-3 py-2 text-sm text-stone-900 focus:border-blue-600 focus:outline-none sm:col-span-3"
              >
                {[1, 2, 3, 4, 6].map((cr) => (
                  <option key={cr} value={cr}>
                    {cr} Cr. {cr === 1 ? 'Hr' : 'Hrs'}
                  </option>
                ))}
              </select>

              <select
                value={course.grade}
                onChange={(e) => updateCourse(course.id, 'grade', e.target.value)}
                aria-label="Grade"
                className="col-span-5 rounded-lg border border-stone-200 bg-white px-3 py-2 text-sm font-semibold text-stone-900 focus:border-blue-600 focus:outline-none sm:col-span-3"
              >
                {VU_GRADING_SCALE.map((g) => (
                  <option key={g.grade} value={g.grade}>
                    {g.grade} ({g.gp.toFixed(2)})
                  </option>
                ))}
              </select>

              <button
                type="button"
                onClick={() => removeCourse(course.id)}
                disabled={courses.length <= 1}
                aria-label="Remove subject"
                className="col-span-2 flex items-center justify-center rounded-lg py-2 text-sm font-bold text-stone-400 transition hover:bg-red-50 hover:text-red-600 disabled:opacity-30 sm:col-span-1"
              >
                ✕
              </button>
            </div>
          ))}
        </div>

        {/* Optional Previous CGPA */}
        <div className="mt-6 border-t border-stone-100 pt-5">
          <h3 className="text-sm font-bold text-stone-900">
            Previous Semesters (Optional — for Cumulative CGPA)
          </h3>
          <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-medium text-stone-600">
                Previous CGPA (0.00 – 4.00)
              </label>
              <input
                type="number"
                step="0.01"
                min="0"
                max="4"
                value={prevCgpa}
                onChange={(e) => setPrevCgpa(e.target.value)}
                placeholder="e.g., 2.85"
                className="mt-1 w-full rounded-xl border border-stone-200 bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-stone-900 focus:border-blue-600 focus:bg-white focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-stone-600">
                Completed Credit Hours
              </label>
              <input
                type="number"
                min="0"
                value={prevCredits}
                onChange={(e) => setPrevCredits(e.target.value)}
                placeholder="e.g., 45"
                className="mt-1 w-full rounded-xl border border-stone-200 bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-stone-900 focus:border-blue-600 focus:bg-white focus:outline-none"
              />
            </div>
          </div>
        </div>
      </div>

      {/* VU Official Grading Scale Table */}
      <section
        id="scale"
        className="mt-8 rounded-2xl border border-stone-200 bg-white p-5 sm:p-6"
      >
        <h2 className="font-display text-lg font-bold text-stone-900">
          Virtual University Grading Scale
        </h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-stone-200 text-xs uppercase text-stone-500">
                <th className="py-2.5 pr-4">Grade</th>
                <th className="py-2.5 pr-4">Grade Point</th>
                <th className="py-2.5 pr-4">Percentage</th>
                <th className="py-2.5">Remarks</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {VU_GRADING_SCALE.map((row) => (
                <tr key={row.grade}>
                  <td className="py-2.5 pr-4 font-mono font-bold text-blue-800">
                    {row.grade}
                  </td>
                  <td className="py-2.5 pr-4 font-mono font-semibold text-stone-900">
                    {row.gp.toFixed(2)}
                  </td>
                  <td className="py-2.5 pr-4 text-stone-600">{row.range}</td>
                  <td className="py-2.5 text-stone-600">{row.remarks}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}