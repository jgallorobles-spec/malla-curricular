export type SubjectStatus = 'none' | 'registered' | 'approved' | 'failed';

export interface Subject {
  id: string;
  code: string;
  name: string;
  semester: number;
  credits: number;
  prerequisites: string[]; // Array of subject codes
}

export interface Career {
  id: string;
  name: string;
  syllabus: Subject[];
}

export interface Student {
  name: string;
  registrationNumber: string;
  careerId: string;
}

export interface AcademicRecord {
  [subjectCode: string]: SubjectStatus;
}
