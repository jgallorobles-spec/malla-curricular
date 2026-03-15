"use client"

import { useAcademicStore } from '@/hooks/use-academic-store';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { GraduationCap, Milestone, Calendar, ArrowRight } from 'lucide-react';
import { Progress } from '@/components/ui/progress';

export default function GradSimulatorPage() {
  const { record, getStats, getSyllabus, getCareerName } = useAcademicStore();
  const stats = getStats();
  const syllabus = getSyllabus();

  const pendingSubjects = syllabus.filter(s => record[s.code] !== 'approved');
  
  const estimatedSemesters = Math.ceil(pendingSubjects.length / 5); // Assuming 5 subjects per semester average

  return (
    <div className="space-y-6">
      <header>
        <h1 className="font-headline text-3xl font-bold tracking-tight">Simulador de Graduación</h1>
        <p className="text-muted-foreground">Descubre cuánto te falta para convertirte en profesional.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="md:col-span-2 shadow-sm border-none bg-gradient-to-br from-primary to-primary/80 text-primary-foreground">
          <CardHeader>
            <div className="flex items-center gap-3">
              <GraduationCap className="h-8 w-8" />
              <CardTitle className="font-headline text-2xl">Meta Final: {getCareerName()}</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-8">
            <div className="space-y-2">
              <div className="flex justify-between items-end">
                <span className="text-5xl font-bold">{stats.progress}%</span>
                <span className="text-sm opacity-80 mb-2">Avance Total</span>
              </div>
              <Progress value={stats.progress} className="h-3 bg-white/20" />
            </div>

            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/10">
              <div className="flex items-center gap-3">
                <Milestone className="h-5 w-5 opacity-60" />
                <div>
                    <p className="text-[10px] uppercase opacity-60">Materias Faltantes</p>
                    <p className="text-xl font-bold">{pendingSubjects.length}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Calendar className="h-5 w-5 opacity-60" />
                <div>
                    <p className="text-[10px] uppercase opacity-60">Tiempo Estimado</p>
                    <p className="text-xl font-bold">{estimatedSemesters} Semestres</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-sm">
            <CardHeader>
                <CardTitle className="font-headline">Próximos Hitos</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <HitoItem 
                    title="Ciclo Profesional" 
                    desc="Materias de especialidad" 
                    completed={syllabus.filter(s => s.semester >= 5 && record[s.code] === 'approved').length} 
                    total={syllabus.filter(s => s.semester >= 5).length}
                />
                <HitoItem 
                    title="Proyecto de Grado" 
                    desc="Investigación y tesis" 
                    completed={syllabus.filter(s => (s.code.includes('TES') || s.code.includes('TG')) && record[s.code] === 'approved').length} 
                    total={syllabus.filter(s => s.semester >= 8 && (s.name.includes('Taller') || s.name.includes('Proyecto'))).length}
                />
                <HitoItem 
                    title="Créditos Restantes" 
                    desc="Para alcanzar el total" 
                    completed={stats.approvedCredits} 
                    total={stats.totalCredits}
                />
            </CardContent>
        </Card>
      </div>

      <h2 className="font-headline text-xl font-bold mt-8">Ruta Crítica Sugerida</h2>
      <div className="flex flex-col space-y-4">
        {[...new Set(pendingSubjects.map(s => s.semester))].sort((a, b) => a - b).slice(0, 3).map(sem => (
            <div key={sem} className="flex items-center gap-4 bg-card p-4 rounded-xl shadow-sm border">
                <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center font-bold text-primary">
                    {sem}
                </div>
                <div className="flex-1">
                    <p className="font-bold">Prioridad Semestre {sem}</p>
                    <p className="text-xs text-muted-foreground truncate max-w-md">
                        {pendingSubjects.filter(s => s.semester === sem).map(s => s.name).join(', ')}
                    </p>
                </div>
                <ArrowRight className="h-5 w-5 text-muted-foreground" />
            </div>
        ))}
      </div>
    </div>
  );
}

function HitoItem({ title, desc, completed, total }: any) {
    const isDone = total > 0 && completed >= total;
    return (
        <div className="flex items-start gap-3">
            <div className={`mt-1 h-2 w-2 rounded-full ${isDone ? 'bg-emerald-500' : 'bg-slate-300'}`} />
            <div>
                <p className={`text-sm font-medium ${isDone ? 'line-through opacity-50' : ''}`}>{title}</p>
                <p className="text-[10px] text-muted-foreground">{desc}</p>
                <p className="text-[10px] font-bold mt-1">{completed} / {total}</p>
            </div>
        </div>
    )
}
