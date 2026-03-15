
import { Subject } from '@/lib/types';

export const SYLLABUS: Subject[] = [
  // SEMESTER 1
  { id: '1', code: 'MAT101', name: 'Cálculo I', semester: 1, credits: 5, prerequisites: [] },
  { id: '2', code: 'FIS101', name: 'Física General I', semester: 1, credits: 5, prerequisites: [] },
  { id: '3', code: 'PRO101', name: 'Programación I', semester: 1, credits: 4, prerequisites: [] },
  { id: '4', code: 'LIN101', name: 'Inglés Técnico I', semester: 1, credits: 2, prerequisites: [] },
  { id: '5', code: 'HUM101', name: 'Ética y Sociedad', semester: 1, credits: 2, prerequisites: [] },
  { id: '6', code: 'ALG101', name: 'Álgebra Lineal', semester: 1, credits: 4, prerequisites: [] },

  // SEMESTER 2
  { id: '7', code: 'MAT102', name: 'Cálculo II', semester: 2, credits: 5, prerequisites: ['MAT101'] },
  { id: '8', code: 'FIS102', name: 'Física General II', semester: 2, credits: 5, prerequisites: ['FIS101'] },
  { id: '9', code: 'PRO102', name: 'Programación II', semester: 2, credits: 4, prerequisites: ['PRO101'] },
  { id: '10', code: 'MAT103', name: 'Matemática Discreta', semester: 2, credits: 4, prerequisites: ['MAT101'] },
  { id: '11', code: 'LIN102', name: 'Inglés Técnico II', semester: 2, credits: 2, prerequisites: ['LIN101'] },
  { id: '12', code: 'SIS101', name: 'Arquitectura de Computadores I', semester: 2, credits: 4, prerequisites: ['PRO101'] },

  // SEMESTER 3
  { id: '13', code: 'EST101', name: 'Estadística I', semester: 3, credits: 4, prerequisites: ['MAT102'] },
  { id: '14', code: 'DAT101', name: 'Estructura de Datos', semester: 3, credits: 4, prerequisites: ['PRO102'] },
  { id: '15', code: 'MAT104', name: 'Ecuaciones Diferenciales', semester: 3, credits: 4, prerequisites: ['MAT102'] },
  { id: '16', code: 'SIS102', name: 'Arquitectura de Computadores II', semester: 3, credits: 4, prerequisites: ['SIS101'] },
  { id: '17', code: 'PRO103', name: 'Programación III (Web)', semester: 3, credits: 4, prerequisites: ['PRO102'] },

  // SEMESTER 4
  { id: '18', code: 'DB101', name: 'Bases de Datos I', semester: 4, credits: 4, prerequisites: ['DAT101'] },
  { id: '19', code: 'OPS101', name: 'Sistemas Operativos I', semester: 4, credits: 4, prerequisites: ['SIS102'] },
  { id: '20', code: 'SOF101', name: 'Ingeniería de Software I', semester: 4, credits: 4, prerequisites: ['PRO103'] },
  { id: '21', code: 'MAT105', name: 'Métodos Numéricos', semester: 4, credits: 4, prerequisites: ['MAT104'] },
  { id: '22', code: 'RED101', name: 'Redes de Computadoras I', semester: 4, credits: 4, prerequisites: ['SIS102'] },

  // SEMESTER 5
  { id: '23', code: 'DB102', name: 'Bases de Datos II', semester: 5, credits: 4, prerequisites: ['DB101'] },
  { id: '24', code: 'OPS102', name: 'Sistemas Operativos II', semester: 5, credits: 4, prerequisites: ['OPS101'] },
  { id: '25', code: 'SOF102', name: 'Ingeniería de Software II', semester: 5, credits: 4, prerequisites: ['SOF101'] },
  { id: '26', code: 'AI101', name: 'Inteligencia Artificial', semester: 5, credits: 4, prerequisites: ['DAT101', 'EST101'] },
  { id: '27', code: 'RED102', name: 'Redes de Computadoras II', semester: 5, credits: 4, prerequisites: ['RED101'] },

  // SEMESTER 6
  { id: '28', code: 'SEC101', name: 'Seguridad Informática', semester: 6, credits: 4, prerequisites: ['RED102', 'OPS102'] },
  { id: '29', code: 'MOB101', name: 'Desarrollo de Apps Móviles', semester: 6, credits: 4, prerequisites: ['PRO103'] },
  { id: '30', code: 'SOF103', name: 'Arquitectura de Software', semester: 6, credits: 4, prerequisites: ['SOF102'] },
  { id: '31', code: 'DAT201', name: 'Big Data', semester: 6, credits: 4, prerequisites: ['DB102', 'EST101'] },
  { id: '32', code: 'CLO101', name: 'Computación en la Nube', semester: 6, credits: 4, prerequisites: ['RED102', 'OPS102'] },

  // SEMESTER 7
  { id: '33', code: 'ML101', name: 'Aprendizaje Automático (ML)', semester: 7, credits: 4, prerequisites: ['AI101', 'MAT105'] },
  { id: '34', code: 'SEC102', name: 'Criptografía', semester: 7, credits: 4, prerequisites: ['MAT103', 'SEC101'] },
  { id: '35', code: 'DEV101', name: 'DevOps & CI/CD', semester: 7, credits: 4, prerequisites: ['SOF102', 'CLO101'] },
  { id: '36', code: 'DIS101', name: 'Sistemas Distribuidos', semester: 7, credits: 4, prerequisites: ['RED102', 'OPS102'] },

  // SEMESTER 8
  { id: '37', code: 'DS101', name: 'Ciencia de Datos', semester: 8, credits: 4, prerequisites: ['DAT201', 'ML101'] },
  { id: '38', code: 'BLC101', name: 'Blockchain & Web3', semester: 8, credits: 4, prerequisites: ['SEC102', 'DIS101'] },
  { id: '39', code: 'PAR101', name: 'Computación Paralela', semester: 8, credits: 4, prerequisites: ['SIS102', 'MAT105'] },
  { id: '40', code: 'TES101', name: 'Taller de Grado I', semester: 8, credits: 4, prerequisites: ['SOF103'] },

  // SEMESTER 9
  { id: '41', code: 'TES102', name: 'Taller de Grado II', semester: 9, credits: 4, prerequisites: ['TES101'] },
  { id: '42', code: 'ADM101', name: 'Gestión de Proyectos IT', semester: 9, credits: 4, prerequisites: ['SOF103'] },
  { id: '43', code: 'SOF201', name: 'Ingeniería de Software Avanzada', semester: 9, credits: 4, prerequisites: ['SOF103', 'DEV101'] },

  // SEMESTER 10
  { id: '44', code: 'TES103', name: 'Proyecto Final', semester: 10, credits: 10, prerequisites: ['TES102'] },
  { id: '45', code: 'PRO201', name: 'Prácticas Profesionales', semester: 10, credits: 5, prerequisites: ['TES102'] },
];
