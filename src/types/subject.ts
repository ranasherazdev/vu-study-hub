export type Department =
  | 'Computer Science'
  | 'Management'
  | 'English'
  | 'Mathematics'
  | 'Economics';

export type ResourceCategory =
  | 'Handouts'
  | 'Midterm Past Papers'
  | 'Final Term Past Papers'
  | 'Highlighted Notes';

export type StorageProvider = 'Google Drive' | 'Cloudflare R2';

export interface StudyResource {
  fileId: string;
  title: string;
  category: ResourceCategory;
  description: string;
  fileSize: string;
  pages: number;
  updatedAt: string;
  provider: StorageProvider;
  downloadUrl: string;
}

export interface McqQuestion {
  id: string;
  lecture?: string;
  question: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
  examTerm: 'Midterm' | 'Final Term';
}

export interface Subject {
  code: string;
  title: string;
  department: Department;
  creditHours: number;
  semester: number;
  instructor: string;
  overview: string;
  syllabusTopics: string[];
  resources: StudyResource[];
  mcqs: McqQuestion[];
}

export interface ResolvedResource {
  subject: Subject;
  resource: StudyResource;
}