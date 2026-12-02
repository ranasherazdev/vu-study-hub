import rawSubjects from '../../data/subjects.json';
import type {
  Department,
  ResolvedResource,
  ResourceCategory,
  StudyResource,
  Subject,
} from '@/types/subject';

const SUBJECTS: Subject[] = rawSubjects as Subject[];

export function getAllSubjects(): Subject[] {
  return [...SUBJECTS].sort((a, b) => a.code.localeCompare(b.code));
}

export function getSubjectByCode(code: string): Subject | undefined {
  const normalized = code.trim().toUpperCase();
  return SUBJECTS.find((subject) => subject.code.toUpperCase() === normalized);
}

export function getAllSubjectCodes(): string[] {
  return getAllSubjects().map((subject) => subject.code);
}

export function getDepartments(): Department[] {
  return Array.from(new Set(SUBJECTS.map((subject) => subject.department)));
}

export function filterSubjects(
  subjects: Subject[],
  query: string,
  department: Department | 'All' = 'All',
): Subject[] {
  const normalizedQuery = query.trim().toLowerCase();

  return subjects.filter((subject) => {
    if (department !== 'All' && subject.department !== department) {
      return false;
    }
    if (!normalizedQuery) return true;
    if (subject.code.toLowerCase().includes(normalizedQuery)) return true;

    const fields = [
      subject.title,
      subject.department,
      subject.instructor,
      subject.overview,
      ...subject.syllabusTopics,
    ];

    if (normalizedQuery.length <= 3) {
      const escaped = normalizedQuery.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const wordStart = new RegExp(`\\b${escaped}`, 'i');
      return fields.some((field) => wordStart.test(field));
    }

    return fields.some((field) => field.toLowerCase().includes(normalizedQuery));
  });
}

export function getResourceByFileId(fileId: string): ResolvedResource | undefined {
  const normalized = fileId.trim().toLowerCase();
  for (const subject of SUBJECTS) {
    const resource = subject.resources.find(
      (item) => item.fileId.toLowerCase() === normalized,
    );
    if (resource) return { subject, resource };
  }
  return undefined;
}

export function getAllFileIds(): string[] {
  return SUBJECTS.flatMap((subject) => subject.resources.map((r) => r.fileId));
}

export function groupResourcesByCategory(
  resources: StudyResource[],
): Array<{ category: ResourceCategory; items: StudyResource[] }> {
  const order: ResourceCategory[] = [
    'Handouts',
    'Highlighted Notes',
    'Midterm Past Papers',
    'Final Term Past Papers',
  ];

  return order
    .map((category) => ({
      category,
      items: resources.filter((item) => item.category === category),
    }))
    .filter((group) => group.items.length > 0);
}