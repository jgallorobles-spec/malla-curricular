
"use client"

import { useAcademicStore } from '@/hooks/use-academic-store';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { Sidebar } from '@/components/dashboard/Sidebar';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { student, isLoaded, logout } = useAcademicStore();
  const router = useRouter();

  useEffect(() => {
    if (isLoaded && !student) {
      router.push('/');
    }
  }, [isLoaded, student, router]);

  if (!isLoaded || !student) return null;

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      <Sidebar onLogout={() => {
        logout();
        router.push('/');
      }} />
      <main className="flex-1 overflow-y-auto bg-[#EEF3F8]/30 dark:bg-background/50">
        <div className="container mx-auto px-6 py-8 animate-fade-in">
          {children}
        </div>
      </main>
    </div>
  );
}
