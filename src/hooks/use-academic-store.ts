"use client"

import { useState, useEffect } from 'react';
import { Student, AcademicRecord, SubjectStatus, Subject } from '@/lib/types';
import { getSyllabusForCareer, CAREERS } from '@/data/curriculum';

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

  const login = (name: string, registrationNumber: string, careerId: string) => {
    const newStudent = { name, registrationNumber, careerId };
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

  const getSyllabus = (): Subject[] => {
    if (!student) return [];
    return getSyllabusForCareer(student.careerId);
  };

  const getStats = () => {
    const syllabus = getSyllabus();
    if (syllabus.length === 0) return {
      approvedCount: 0,
      registeredCount: 0,
      failedCount: 0,
      pendingCount: 0,
      totalCredits: 0,
      approvedCredits: 0,
      progress: 0,
    };

    const approved = syllabus.filter(s => record[s.code] === 'approved');
    const registered = syllabus.filter(s => record[s.code] === 'registered');
    const failed = syllabus.filter(s => record[s.code] === 'failed');
    const pending = syllabus.filter(s => !record[s.code] || record[s.code] === 'none' || record[s.code] === 'failed');

    const totalCredits = syllabus.reduce((acc, s) => acc + s.credits, 0);
    const approvedCredits = approved.reduce((acc, s) => acc + s.credits, 0);
    const progress = (approved.length / syllabus.length) * 100;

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

  const getCareerName = () => {
    return CAREERS.find(c => c.id === student?.careerId)?.name || 'N/A';
  };

  return {
    student,
    record,
    isLoaded,
    login,
    logout,
    updateSubjectStatus,
    getStats,
    getSyllabus,
    getCareerName,
  };
}
