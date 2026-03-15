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
  { id: 's5-6', code: 'ELC001', name: 'Administración de Recursos Humanos', semester: 5, credits: 3, prerequisites: [] },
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
  { id: 's7-1', code: 'GRT001', name: 'Modalidad de titulación a nivel de técnico superior', semester: 7, credits: 4, prerequisites: [] },
  { id: 's7-2', code: 'INF433', name: 'Redes I', semester: 7, credits: 4, prerequisites: ['INF323'] },
  { id: 's7-3', code: 'INF413', name: 'Sistemas Operativos II', semester: 7, credits: 4, prerequisites: ['INF323'] },
  { id: 's7-4', code: 'MAT419', name: 'Investigación Operativa II', semester: 7, credits: 4, prerequisites: ['MAT329'] },
  { id: 's7-5', code: 'INF432', name: 'Sistemas para el soporte a la toma de decisiones', semester: 7, credits: 4, prerequisites: ['INF322', 'INF342'] },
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
  { id: 's10-1', code: 'GRL001', name: 'Modalidad de titulación Licenciatura', semester: 10, credits: 10, prerequisites: ['INF511', 'INF512', 'INF513', 'INF552'] },
];

export const INDUSTRIAL_SYLLABUS: Subject[] = [
  // SEMESTER 1
  { id: 'i1-1', code: 'QMC100', name: 'Química General', semester: 1, credits: 5, prerequisites: [] },
  { id: 'i1-2', code: 'FIS100', name: 'Física Básica I', semester: 1, credits: 5, prerequisites: [] },
  { id: 'i1-3', code: 'MEC101', name: 'Dibujo Técnico I', semester: 1, credits: 4, prerequisites: [] },
  { id: 'i1-4', code: 'MAT101', name: 'Cálculo I', semester: 1, credits: 5, prerequisites: [] },
  { id: 'i1-5', code: 'MAT100', name: 'Álgebra I', semester: 1, credits: 4, prerequisites: [] },

  // SEMESTER 2
  { id: 'i2-1', code: 'QMC200', name: 'Química Orgánica', semester: 2, credits: 5, prerequisites: ['QMC100'] },
  { id: 'i2-2', code: 'FIS102', name: 'Física Básica II', semester: 2, credits: 5, prerequisites: ['MAT101', 'FIS100'] },
  { id: 'i2-3', code: 'MAT204', name: 'Informática I', semester: 2, credits: 4, prerequisites: ['MEC101'] },
  { id: 'i2-4', code: 'MAT102', name: 'Cálculo II', semester: 2, credits: 5, prerequisites: ['MAT101'] },
  { id: 'i2-5', code: 'MAT103', name: 'Álgebra II', semester: 2, credits: 4, prerequisites: ['MAT100'] },
  { id: 'i2-6', code: 'ECO101', name: 'Economía General', semester: 2, credits: 4, prerequisites: ['MAT100'] },

  // SEMESTER 3
  { id: 'i3-1', code: 'QMC206', name: 'Fisicoquímica', semester: 3, credits: 4, prerequisites: ['QMC200', 'FIS102'] },
  { id: 'i3-2', code: 'FIS200', name: 'Física Básica III', semester: 3, credits: 5, prerequisites: ['FIS102', 'MAT102'] },
  { id: 'i3-3', code: 'MEC203', name: 'Ciencias de los Materiales', semester: 3, credits: 4, prerequisites: ['MAT204'] },
  { id: 'i3-4', code: 'MAT207', name: 'Ecuaciones Diferenciales', semester: 3, credits: 4, prerequisites: ['MAT102'] },
  { id: 'i3-5', code: 'IND110', name: 'Probabilidad y Estadística', semester: 3, credits: 4, prerequisites: ['MAT103'] },
  { id: 'i3-6', code: 'IND130', name: 'Contabilidad Industrial', semester: 3, credits: 4, prerequisites: ['ECO101'] },

  // SEMESTER 4
  { id: 'i4-1', code: 'MEC244', name: 'Termodinámica Técnica', semester: 4, credits: 4, prerequisites: ['QMC206'] },
  { id: 'i4-2', code: 'MEC200', name: 'Resistencia de los Materiales', semester: 4, credits: 4, prerequisites: ['FIS200', 'MEC203'] },
  { id: 'i4-3', code: 'IND206', name: 'Normas Legales', semester: 4, credits: 3, prerequisites: ['MAT207'] },
  { id: 'i4-4', code: 'IND120', name: 'Estadística Matemática', semester: 4, credits: 4, prerequisites: ['IND110'] },
  { id: 'i4-5', code: 'IND140', name: 'Mercadotecnia Industrial', semester: 4, credits: 4, prerequisites: ['IND130'] },

  // SEMESTER 5
  { id: 'i5-1', code: 'MEC265', name: 'Máquinas Térmicas', semester: 5, credits: 4, prerequisites: ['MEC244'] },
  { id: 'i5-2', code: 'MEC242', name: 'Tecnología Mecánica', semester: 5, credits: 4, prerequisites: ['MEC200'] },
  { id: 'i5-3', code: 'ELC277', name: 'Electrotecnia Industrial I', semester: 5, credits: 4, prerequisites: ['MEC203'] },
  { id: 'i5-4', code: 'IND207', name: 'Metodología de la Investigación', semester: 5, credits: 4, prerequisites: ['IND206', 'IND120'] },
  { id: 'i5-5', code: 'IND150', name: 'Investigación Operativa I', semester: 5, credits: 4, prerequisites: ['IND120'] },
  { id: 'i5-6', code: 'IND201', name: 'Administración Industrial', semester: 5, credits: 4, prerequisites: ['IND140'] },

  // SEMESTER 6
  { id: 'i6-1', code: 'IND175', name: 'Operaciones Unitarias I', semester: 6, credits: 4, prerequisites: ['MEC265'] },
  { id: 'i6-2', code: 'MEC255', name: 'Elementos de Máquinas', semester: 6, credits: 4, prerequisites: ['MEC242', 'ELC277'] },
  { id: 'i6-3', code: 'IND300', name: 'Electiva I', semester: 6, credits: 3, prerequisites: ['ELC277', 'IND206'] },
  { id: 'i6-4', code: 'IND208', name: 'Gestión de Talento', semester: 6, credits: 4, prerequisites: ['IND207'] },
  { id: 'i6-5', code: 'IND155', name: 'Investigación Operativa II', semester: 6, credits: 4, prerequisites: ['IND150'] },
  { id: 'i6-6', code: 'IND223', name: 'Ingeniería de Métodos', semester: 6, credits: 4, prerequisites: ['IND201', 'IND207'] },

  // SEMESTER 7
  { id: 'i7-1', code: 'IND176', name: 'Operaciones Unitarias II', semester: 7, credits: 4, prerequisites: ['IND175'] },
  { id: 'i7-2', code: 'IND241', name: 'Control Automático', semester: 7, credits: 4, prerequisites: ['MEC255'] },
  { id: 'i7-3', code: 'IND204', name: 'Higiene y Seguridad Industrial', semester: 7, credits: 4, prerequisites: ['IND300', 'MEC255'] },
  { id: 'i7-4', code: 'IND270', name: 'Finanzas para la Ingeniería', semester: 7, credits: 4, prerequisites: ['IND208'] },
  { id: 'i7-5', code: 'IND210', name: 'Planificación Control de Producción I', semester: 7, credits: 4, prerequisites: ['IND155'] },
  { id: 'i7-6', code: 'IND236', name: 'Costos Industriales I', semester: 7, credits: 4, prerequisites: ['IND223'] },

  // SEMESTER 8
  { id: 'i8-1', code: 'IND225', name: 'Procesos Industriales', semester: 8, credits: 4, prerequisites: ['IND176'] },
  { id: 'i8-2', code: 'IND285', name: 'Medio Ambiente en la Industria', semester: 8, credits: 4, prerequisites: ['IND241'] },
  { id: 'i8-3', code: 'IND286', name: 'Mantenimiento e Instalaciones Industriales', semester: 8, credits: 4, prerequisites: ['IND204'] },
  { id: 'i8-4', code: 'IND216', name: 'Preparación y Evaluación de Proyecto', semester: 8, credits: 4, prerequisites: ['IND270'] },
  { id: 'i8-5', code: 'IND211', name: 'Planificación Control de Producción II', semester: 8, credits: 4, prerequisites: ['IND210'] },
  { id: 'i8-6', code: 'IND237', name: 'Costos Industriales II', semester: 8, credits: 4, prerequisites: ['IND236'] },

  // SEMESTER 9
  { id: 'i9-1', code: 'IND245', name: 'Control de Calidad', semester: 9, credits: 4, prerequisites: ['IND225'] },
  { id: 'i9-2', code: 'IND250', name: 'Prácticas Industriales', semester: 9, credits: 5, prerequisites: ['IND225', 'IND285', 'IND286', 'IND216', 'IND211', 'IND237'] },
  { id: 'i9-3', code: 'IND242', name: 'Tecnologías Avanzadas', semester: 9, credits: 4, prerequisites: ['IND286'] },
  { id: 'i9-4', code: 'IND226', name: 'Emprendedurismo Innovación', semester: 9, credits: 4, prerequisites: ['IND216'] },
  { id: 'i9-5', code: 'IND212', name: 'Logística', semester: 9, credits: 4, prerequisites: ['IND211'] },
  { id: 'i9-6', code: 'IND238', name: 'Planeación Estratégica', semester: 9, credits: 4, prerequisites: ['IND237', 'IND211'] },

  // SEMESTER 10
  { id: 'i10-1', code: 'GRL001', name: 'Modalidad de Graduación', semester: 10, credits: 10, prerequisites: ['IND245', 'IND250', 'IND242', 'IND226', 'IND212', 'IND238'] },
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
