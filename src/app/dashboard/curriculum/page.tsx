
"use client"

import { useState } from 'react';
import { useAcademicStore } from '@/hooks/use-academic-store';
import { SYLLABUS } from '@/data/curriculum';
import { SubjectCard } from '@/components/dashboard/SubjectCard';
import { Input } from '@/components/ui/input';
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Search, Filter, SlidersHorizontal } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function CurriculumPage() {
  const { record, updateSubjectStatus } = useAcademicStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [semesterFilter, setSemesterFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');

  const filteredSubjects = SYLLABUS.filter(subject => {
    const matchesSearch = 
      subject.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      subject.code.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesSemester = semesterFilter === 'all' || subject.semester.toString() === semesterFilter;
    
    const currentStatus = record[subject.code] || 'none';
    const matchesStatus = statusFilter === 'all' || currentStatus === statusFilter;

    return matchesSearch && matchesSemester && matchesStatus;
  });

  const semesters = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="font-headline text-3xl font-bold tracking-tight">Malla Curricular</h1>
          <p className="text-muted-foreground">Explora y gestiona el estado de tus materias.</p>
        </div>
      </div>

      <Card className="shadow-sm border-none bg-card/50 backdrop-blur-sm">
        <CardContent className="p-4">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            <div className="md:col-span-6 relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="Buscar por nombre o código..." 
                className="pl-10"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div className="md:col-span-3">
              <Select value={semesterFilter} onValueChange={setSemesterFilter}>
                <SelectTrigger>
                  <Filter className="mr-2 h-4 w-4 text-muted-foreground" />
                  <SelectValue placeholder="Semestre" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos los Semestres</SelectItem>
                  {semesters.map(s => (
                    <SelectItem key={s} value={s.toString()}>Semestre {s}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="md:col-span-3">
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger>
                  <SlidersHorizontal className="mr-2 h-4 w-4 text-muted-foreground" />
                  <SelectValue placeholder="Estado" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Cualquier Estado</SelectItem>
                  <SelectItem value="none">No inscrita</SelectItem>
                  <SelectItem value="registered">Inscrita</SelectItem>
                  <SelectItem value="approved">Aprobada</SelectItem>
                  <SelectItem value="failed">Aplazada</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredSubjects.length > 0 ? (
          filteredSubjects.map(subject => (
            <SubjectCard 
              key={subject.id} 
              subject={subject} 
              status={record[subject.code] || 'none'}
              onStatusChange={(status) => updateSubjectStatus(subject.code, status)}
            />
          ))
        ) : (
          <div className="col-span-full py-20 text-center">
            <p className="text-muted-foreground italic">No se encontraron materias con los filtros seleccionados.</p>
            <Button variant="link" onClick={() => { setSearchQuery(''); setSemesterFilter('all'); setStatusFilter('all'); }}>
              Limpiar filtros
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}

import { Card } from '@/components/ui/card';
import { CardContent as CardContentOrig } from '@/components/ui/card';
