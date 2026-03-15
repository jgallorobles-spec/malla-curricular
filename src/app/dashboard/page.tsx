
"use client"

import { useAcademicStore } from '@/hooks/use-academic-store';
import { Progress } from '@/components/ui/progress';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { SYLLABUS } from '@/data/curriculum';
import { 
  CheckCircle2, 
  BookMarked, 
  CircleDashed, 
  XCircle,
  TrendingUp,
  Award,
  Clock
} from 'lucide-react';

export default function DashboardPage() {
  const { student, getStats } = useAcademicStore();
  const stats = getStats();

  const semesterData = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(sem => {
    const subjects = SYLLABUS.filter(s => s.semester === sem);
    return {
      semester: sem,
      count: subjects.length
    };
  });

  return (
    <div className="space-y-8">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="font-headline text-3xl font-bold tracking-tight">¡Hola, {student?.name}!</h1>
          <p className="text-muted-foreground">Bienvenido a tu portal de seguimiento académico.</p>
        </div>
        <Card className="bg-primary text-primary-foreground min-w-[200px]">
          <CardContent className="p-4 flex items-center gap-4">
            <div className="h-10 w-10 rounded-full bg-white/20 flex items-center justify-center">
              <Award className="h-6 w-6" />
            </div>
            <div>
              <p className="text-[10px] uppercase font-bold opacity-80">Registro</p>
              <p className="font-headline font-bold">{student?.registrationNumber}</p>
            </div>
          </CardContent>
        </Card>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <StatCard 
          title="Aprobadas" 
          value={stats.approvedCount} 
          icon={CheckCircle2} 
          color="text-emerald-500" 
          subText={`${stats.approvedCredits} créditos`}
        />
        <StatCard 
          title="Inscritas" 
          value={stats.registeredCount} 
          icon={BookMarked} 
          color="text-blue-500" 
          subText="Este ciclo"
        />
        <StatCard 
          title="Pendientes" 
          value={stats.pendingCount} 
          icon={CircleDashed} 
          color="text-slate-400" 
          subText="Por cursar"
        />
        <StatCard 
          title="Aplazadas" 
          value={stats.failedCount} 
          icon={XCircle} 
          color="text-rose-500" 
          subText="Requeridas"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 shadow-sm">
          <CardHeader>
            <CardTitle className="font-headline">Progreso de la Carrera</CardTitle>
            <CardDescription>Avance acumulado basado en materias aprobadas.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-end justify-between">
              <div className="space-y-1">
                <span className="text-4xl font-headline font-bold text-primary">{stats.progress}%</span>
                <p className="text-sm text-muted-foreground">Completado</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-medium">{stats.approvedCredits} / {stats.totalCredits}</p>
                <p className="text-xs text-muted-foreground uppercase">Créditos Totales</p>
              </div>
            </div>
            <Progress value={stats.progress} className="h-3" />
            
            <div className="pt-4 border-t grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <TrendingUp className="h-4 w-4" /> Promedio Estimado
                </div>
                <p className="text-lg font-bold">N/A</p>
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Clock className="h-4 w-4" /> Semestres Restantes
                </div>
                <p className="text-lg font-bold">~ {Math.ceil((100 - stats.progress) / 10)} sem.</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle className="font-headline">Materias Recientes</CardTitle>
            <CardDescription>Últimos cambios de estado.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {SYLLABUS.slice(0, 5).map(s => (
                <div key={s.id} className="flex items-center justify-between text-sm">
                  <span className="font-medium truncate mr-2">{s.name}</span>
                  <div className="h-2 w-2 rounded-full bg-slate-300" />
                </div>
              ))}
              <p className="text-center text-xs text-muted-foreground pt-4">Consulta la malla completa para ver detalles.</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function StatCard({ title, value, icon: Icon, color, subText }: any) {
  return (
    <Card className="shadow-sm hover:shadow-md transition-shadow">
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div className={`p-2 rounded-lg bg-background border ${color}`}>
            <Icon className="h-6 w-6" />
          </div>
          <span className="text-3xl font-headline font-bold">{value}</span>
        </div>
        <div>
          <h3 className="text-sm font-medium text-muted-foreground">{title}</h3>
          <p className="text-xs text-muted-foreground/60">{subText}</p>
        </div>
      </CardContent>
    </Card>
  );
}
