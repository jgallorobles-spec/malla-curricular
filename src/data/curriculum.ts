import { Subject, Career } from '@/lib/types';

export const SYSTEMS_SYLLABUS: Subject[] = [
  // SEMESTER 1
  { id: 's1-1', code: 'MAT101', name: 'Cálculo I', semester: 1, credits: 5, prerequisites: [] },
  { id: 's1-2', code: 'FIS101', name: 'Física General I', semester: 1, credits: 5, prerequisites: [] },
  { id: 's1-3', code: 'PRO101', name: 'Programación I', semester: 1, credits: 4, prerequisites: [] },
  { id: 's1-4', code: 'LIN101', name: 'Inglés Técnico I', semester: 1, credits: 2, prerequisites: [] },
  { id: 's1-5', code: 'HUM101', name: 'Ética y Sociedad', semester: 1, credits: 2, prerequisites: [] },
  { id: 's1-6', code: 'ALG101', name: 'Álgebra Lineal', semester: 1, credits: 4, prerequisites: [] },
  // SEMESTER 2
  { id: 's2-7', code: 'MAT102', name: 'Cálculo II', semester: 2, credits: 5, prerequisites: ['MAT101'] },
  { id: 's2-8', code: 'FIS102', name: 'Física General II', semester: 2, credits: 5, prerequisites: ['FIS101'] },
  { id: 's2-9', code: 'PRO102', name: 'Programación II', semester: 2, credits: 4, prerequisites: ['PRO101'] },
  { id: 's2-10', code: 'MAT103', name: 'Matemática Discreta', semester: 2, credits: 4, prerequisites: ['MAT101'] },
  { id: 's3-14', code: 'DAT101', name: 'Estructura de Datos', semester: 3, credits: 4, prerequisites: ['PRO102'] },
  { id: 's4-18', code: 'DB101', name: 'Bases de Datos I', semester: 4, credits: 4, prerequisites: ['DAT101'] },
  { id: 's5-26', code: 'AI101', name: 'Inteligencia Artificial', semester: 5, credits: 4, prerequisites: ['DAT101'] },
  { id: 's8-40', code: 'TES101', name: 'Taller de Grado I', semester: 8, credits: 4, prerequisites: [] },
  { id: 's9-41', code: 'TES102', name: 'Taller de Grado II', semester: 9, credits: 4, prerequisites: ['TES101'] },
  { id: 's10-44', code: 'TES103', name: 'Proyecto Final', semester: 10, credits: 10, prerequisites: ['TES102'] },
];

export const INDUSTRIAL_SYLLABUS: Subject[] = [
  // SEMESTER 1
  { id: 'i1-1', code: 'MAT101', name: 'Cálculo I', semester: 1, credits: 5, prerequisites: [] },
  { id: 'i1-2', code: 'FIS101', name: 'Física General I', semester: 1, credits: 5, prerequisites: [] },
  { id: 'i1-3', code: 'QUI101', name: 'Química General', semester: 1, credits: 4, prerequisites: [] },
  { id: 'i1-4', code: 'DIB101', name: 'Dibujo Técnico', semester: 1, credits: 3, prerequisites: [] },
  { id: 'i1-5', code: 'ADM101', name: 'Introducción a la Administración', semester: 1, credits: 4, prerequisites: [] },
  // SEMESTER 2
  { id: 'i2-1', code: 'MAT102', name: 'Cálculo II', semester: 2, credits: 5, prerequisites: ['MAT101'] },
  { id: 'i2-2', code: 'FIS102', name: 'Física General II', semester: 2, credits: 5, prerequisites: ['FIS101'] },
  { id: 'i2-3', code: 'EST101', name: 'Estadística I', semester: 2, credits: 4, prerequisites: ['MAT101'] },
  { id: 'i2-4', code: 'TER101', name: 'Termodinámica', semester: 2, credits: 4, prerequisites: ['FIS101'] },
  // SEMESTER 3
  { id: 'i3-1', code: 'MEC101', name: 'Mecánica de Sólidos', semester: 3, credits: 4, prerequisites: ['FIS102'] },
  { id: 'i3-2', code: 'PRO101', name: 'Procesos Industriales I', semester: 3, credits: 4, prerequisites: ['QUI101'] },
  { id: 'i3-3', code: 'ECO101', name: 'Economía General', semester: 3, credits: 4, prerequisites: ['MAT102'] },
  // SEMESTER 8+
  { id: 'i8-1', code: 'TG101', name: 'Taller de Grado I', semester: 8, credits: 4, prerequisites: [] },
  { id: 'i9-1', code: 'TG102', name: 'Taller de Grado II', semester: 9, credits: 4, prerequisites: ['TG101'] },
  { id: 'i10-1', code: 'PF101', name: 'Proyecto Final de Grado', semester: 10, credits: 10, prerequisites: ['TG102'] },
];

export const CAREERS: Career[] = [
  {
    id: 'systems',
    name: 'Ingeniería en Sistemas',
    syllabus: SYSTEMS_SYLLABUS,
  },
  {
    id: 'industrial',
    name: 'Ingeniería Industrial',
    syllabus: INDUSTRIAL_SYLLABUS,
  }
];

export function getSyllabusForCareer(careerId: string): Subject[] {
  return CAREERS.find(c => c.id === careerId)?.syllabus || SYSTEMS_SYLLABUS;
}
