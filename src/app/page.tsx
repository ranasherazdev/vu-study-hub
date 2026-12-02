import HomePortal from '@/components/HomePortal';
import { getAllSubjects, getDepartments } from '@/lib/subjects';

export default function HomePage() {
  const subjects = getAllSubjects();
  const departments = getDepartments();

  return <HomePortal subjects={subjects} departments={departments} />;
}