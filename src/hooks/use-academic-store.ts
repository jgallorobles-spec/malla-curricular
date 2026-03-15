
"use client"

import { useState, useEffect } from 'react';
import { Student, AcademicRecord, SubjectStatus } from '@/lib/types';
import { SYLLABUS } from '@/data/curriculum';

const STORAGE_KEYS = {
  STUDENT: 'syllabusflow_student',
  RECORD: 'syllabusflow_record',
};

export function useAcademicStore() {
  const [student, setStudent] = useState<Student | null>(null);
  const [record, setRecord] = useState<AcademicRecord>({});
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const savedStudent = localStorage.getItem(STORAGE_KEYS.STUDENT);
    const savedRecord = localStorage.getItem(STORAGE_KEYS.RECORD);

    if (savedStudent) setStudent(JSON.parse(savedStudent));
    if (savedRecord) setRecord(JSON.parse(savedRecord));
    
    setIsLoaded(true);
  }, []);

  const login = (name: string, registrationNumber: string) => {
    const newStudent = { name, registrationNumber };
    setStudent(newStudent);
    localStorage.setItem(STORAGE_KEYS.STUDENT, JSON.stringify(newStudent));
  };

  const logout = () => {
    setStudent(null);
    setRecord({});
    localStorage.removeItem(STORAGE_KEYS.STUDENT);
    localStorage.removeItem(STORAGE_KEYS.RECORD);
  };

  const updateSubjectStatus = (code: string, status: SubjectStatus) => {
    const newRecord = { ...record, [code]: status };
    setRecord(newRecord);
    localStorage.setItem(STORAGE_KEYS.RECORD, JSON.stringify(newRecord));
  };

  const getStats = () => {
    const approved = SYLLABUS.filter(s => record[s.code] === 'approved');
    const registered = SYLLABUS.filter(s => record[s.code] === 'registered');
    const failed = SYLLABUS.filter(s => record[s.code] === 'failed');
    const pending = SYLLABUS.filter(s => !record[s.code] || record[s.code] === 'none' || record[s.code] === 'failed');

    const totalCredits = SYLLABUS.reduce((acc, s) => acc + s.credits, 0);
    const approvedCredits = approved.reduce((acc, s) => acc + s.credits, 0);
    const progress = (approved.length / SYLLABUS.length) * 100;

    return {
      approvedCount: approved.length,
      registeredCount: registered.length,
      failedCount: failed.length,
      pendingCount: pending.length,
      totalCredits,
      approvedCredits,
      progress: Math.round(progress),
    };
  };

  return {
    student,
    record,
    isLoaded,
    login,
    logout,
    updateSubjectStatus,
    getStats,
  };
}
