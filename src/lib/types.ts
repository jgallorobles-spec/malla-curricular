
export type SubjectStatus = 'none' | 'registered' | 'approved' | 'failed';

export interface Subject {
  id: string;
  code: string;
  name: string;
  semester: number;
  credits: number;
  prerequisites: string[]; // Array of subject codes
}

export interface Student {
  name: string;
  registrationNumber: string;
}

export interface AcademicRecord {
  [subjectCode: string]: SubjectStatus;
}
