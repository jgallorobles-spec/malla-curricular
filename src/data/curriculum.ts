import { Subject, Career } from '@/lib/types';

export const SYSTEMS_SYLLABUS: Subject[] = [
  // SEMESTER 1
  { id: 's1-1', code: 'MAT101', name: 'Cálculo I', semester: 1, credits: 5, prerequisites: [] },
  { id: 's1-2', code: 'INF119', name: 'Estructuras Discretas', semester: 1, credits: 4, prerequisites: [] },
  { id: 's1-3', code: 'INF110', name: 'Introducción a la Informática', semester: 1, credits: 5, prerequisites: [] },
  { id: 's1-4', code: 'FIS100', name: 'Física I', semester: 1, credits: 5, prerequisites: [] },
  { id: 's1-5', code: 'LIN100', name: 'Inglés Técnico I', semester: 1, credits: 2, prerequisites: [] },

  // SEMESTER 2
  { id: 's2-1', code: 'MAT102', name: 'Cálculo II', semester: 2, credits: 5, prerequisites: ['MAT101'] },
  { id: 's2-2', code: 'MAT103', name: 'Álgebra Lineal', semester: 2, credits: 4, prerequisites: ['INF119'] },
  { id: 's2-3', code: 'INF120', name: 'Programación I', semester: 2, credits: 5, prerequisites: ['INF110'] },
  { id: 's2-4', code: 'FIS102', name: 'Física II', semester: 2, credits: 5, prerequisites: ['FIS100'] },
  { id: 's2-5', code: 'LIN101', name: 'Inglés Técnico II', semester: 2, credits: 2, prerequisites: ['LIN100'] },

  // SEMESTER 3
  { id: 's3-1', code: 'INF211', name: 'Arquitectura de Computadoras', semester: 3, credits: 4, prerequisites: ['INF120', 'FIS102'] },
  { id: 's3-2', code: 'INF210', name: 'Programación II', semester: 3, credits: 5, prerequisites: ['INF120', 'MAT103'] },
  { id: 's3-3', code: 'MAT207', name: 'Ecuaciones Diferenciales', semester: 3, credits: 4, prerequisites: ['MAT102'] },
  { id: 's3-4', code: 'ADM100', name: 'Administración', semester: 3, credits: 4, prerequisites: [] },
  { id: 's3-5', code: 'FIS200', name: 'Física III', semester: 3, credits: 4, prerequisites: ['FIS102'] },

  // SEMESTER 4
  { id: 's4-1', code: 'MAT202', name: 'Probabilidades y Estadísticas I', semester: 4, credits: 4, prerequisites: ['MAT102'] },
  { id: 's4-2', code: 'INF221', name: 'Programación Ensamblador', semester: 4, credits: 4, prerequisites: ['INF211'] },
  { id: 's4-3', code: 'MAT205', name: 'Métodos Numéricos', semester: 4, credits: 4, prerequisites: ['MAT207'] },
  { id: 's4-4', code: 'INF220', name: 'Estructura de Datos I', semester: 4, credits: 5, prerequisites: ['INF210', 'MAT101'] },
  { id: 's4-5', code: 'ADM200', name: 'Contabilidad', semester: 4, credits: 4, prerequisites: ['ADM100'] },

  // SEMESTER 5
  { id: 's5-1', code: 'MAT302', name: 'Probabilidades y Estadísticas II', semester: 5, credits: 4, prerequisites: ['MAT202'] },
  { id: 's5-2', code: 'INF312', name: 'Bases de Datos I', semester: 5, credits: 5, prerequisites: ['INF220'] },
  { id: 's5-3', code: 'ECO300', name: 'Economía para la gestión', semester: 5, credits: 4, prerequisites: ['ADM200'] },
  { id: 's5-4', code: 'ADM330', name: 'Organización y Métodos', semester: 5, credits: 4, prerequisites: ['ADM200'] },
  { id: 's5-5', code: 'INF310', name: 'Estructuras de Datos II', semester: 5, credits: 5, prerequisites: ['INF220'] },
  { id: 's5-6', code: 'ELC001', name: 'Adm. de Recursos Humanos', semester: 5, credits: 3, prerequisites: [] },
  { id: 's5-7', code: 'ELC002', name: 'Costos y presupuestos', semester: 5, credits: 3, prerequisites: [] },

  // SEMESTER 6
  { id: 's6-1', code: 'INF323', name: 'Sistemas Operativos I', semester: 6, credits: 4, prerequisites: ['INF310'] },
  { id: 's6-2', code: 'INF322', name: 'Bases de Datos II', semester: 6, credits: 4, prerequisites: ['INF312'] },
  { id: 's6-3', code: 'MAT329', name: 'Investigación Operativa I', semester: 6, credits: 4, prerequisites: ['MAT302'] },
  { id: 's6-4', code: 'ADM320', name: 'Finanzas para la empresa', semester: 6, credits: 4, prerequisites: ['ADM330'] },
  { id: 's6-5', code: 'INF342', name: 'Sistemas de Información I', semester: 6, credits: 4, prerequisites: ['INF312'] },
  { id: 's6-6', code: 'ELC003', name: 'Producción y marketing', semester: 6, credits: 3, prerequisites: [] },
  { id: 's6-7', code: 'ELC004', name: 'Reingeniería', semester: 6, credits: 3, prerequisites: [] },

  // SEMESTER 7
  { id: 's7-1', code: 'GRT001', name: 'Modalidad de Titulación Técnico Superior', semester: 7, credits: 4, prerequisites: [] },
  { id: 's7-2', code: 'INF433', name: 'Redes I', semester: 7, credits: 4, prerequisites: ['INF323'] },
  { id: 's7-3', code: 'INF413', name: 'Sistemas Operativos II', semester: 7, credits: 4, prerequisites: ['INF323'] },
  { id: 's7-4', code: 'MAT419', name: 'Investigación Operativa II', semester: 7, credits: 4, prerequisites: ['MAT329'] },
  { id: 's7-5', code: 'INF432', name: 'Soporte Toma de Decisiones', semester: 7, credits: 4, prerequisites: ['INF322', 'INF342'] },
  { id: 's7-6', code: 'INF412', name: 'Sistemas de Información II', semester: 7, credits: 4, prerequisites: ['INF342', 'INF322'] },
  { id: 's7-7', code: 'ELC005', name: 'Ingeniería de calidad', semester: 7, credits: 3, prerequisites: [] },
  { id: 's7-8', code: 'ELC006', name: 'Benchmarking', semester: 7, credits: 3, prerequisites: [] },

  // SEMESTER 8
  { id: 's8-1', code: 'INF423', name: 'Redes II', semester: 8, credits: 4, prerequisites: ['INF433'] },
  { id: 's8-2', code: 'ECO449', name: 'Preparación y Evaluación de Proyectos', semester: 8, credits: 4, prerequisites: ['MAT419'] },
  { id: 's8-3', code: 'INF462', name: 'Auditoría Informática', semester: 8, credits: 4, prerequisites: ['INF412', 'ADM320'] },
  { id: 's8-4', code: 'INF422', name: 'Ingeniería de Software I', semester: 8, credits: 4, prerequisites: ['INF412'] },
  { id: 's8-5', code: 'INF442', name: 'Sistemas de Información Geográfica', semester: 8, credits: 4, prerequisites: ['INF412'] },
  { id: 's8-6', code: 'ELC007', name: 'Criptografía y Seguridad', semester: 8, credits: 3, prerequisites: [] },
  { id: 's8-7', code: 'ELC008', name: 'Control y Automatización', semester: 8, credits: 3, prerequisites: [] },

  // SEMESTER 9
  { id: 's9-1', code: 'INF511', name: 'Taller de Grado I', semester: 9, credits: 4, prerequisites: ['INF422', 'INF423'] },
  { id: 's9-2', code: 'INF512', name: 'Ingeniería de Software II', semester: 9, credits: 4, prerequisites: ['INF462', 'INF442'] },
  { id: 's9-3', code: 'INF513', name: 'Tecnología WEB', semester: 9, credits: 4, prerequisites: ['ECO449'] },
  { id: 's9-4', code: 'INF552', name: 'Arquitectura del Software', semester: 9, credits: 4, prerequisites: [] },

  // SEMESTER 10
  { id: 's10-1', code: 'GRL001', name: 'Modalidad de Titulación Licenciatura', semester: 10, credits: 10, prerequisites: ['INF511', 'INF512', 'INF513', 'INF552'] },
];

export const INDUSTRIAL_SYLLABUS: Subject[] = [
  // SEMESTER 1
  { id: 'i1-1', code: 'MAT101', name: 'Cálculo I', semester: 1, credits: 5, prerequisites: [] },
  { id: 'i1-2', code: 'FIS101', name: 'Física General I', semester: 1, credits: 5, prerequisites: [] },
  { id: 'i1-3', code: 'QUI101', name: 'Química General', semester: 1, credits: 4, prerequisites: [] },
  { id: 'i1-4', code: 'DIB101', name: 'Dibujo Técnico', semester: 1, credits: 3, prerequisites: [] },
  { id: 'i1-5', code: 'ADM101', name: 'Introducción a la Administración', semester: 1, credits: 4, prerequisites: [] },
  // ... resto de materias industriales ...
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
