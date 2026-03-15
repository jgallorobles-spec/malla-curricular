
"use client"

import { useAcademicStore } from '@/hooks/use-academic-store';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { SYLLABUS } from '@/data/curriculum';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend
} from 'recharts';

export default function StatsPage() {
  const { record, getStats } = useAcademicStore();
  const stats = getStats();

  // Progress by semester
  const semesterData = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(sem => {
    const subjects = SYLLABUS.filter(s => s.semester === sem);
    const approved = subjects.filter(s => record[s.code] === 'approved');
    return {
      name: `Sem ${sem}`,
      total: subjects.length,
      approved: approved.length,
    };
  });

  const pieData = [
    { name: 'Aprobadas', value: stats.approvedCount, color: '#10b981' },
    { name: 'Pendientes', value: stats.pendingCount, color: '#94a3b8' },
    { name: 'Inscritas', value: stats.registeredCount, color: '#3b82f6' },
    { name: 'Aplazadas', value: stats.failedCount, color: '#f43f5e' },
  ];

  return (
    <div className="space-y-6">
      <header>
        <h1 className="font-headline text-3xl font-bold tracking-tight">Análisis Académico</h1>
        <p className="text-muted-foreground">Visualiza tu desempeño y avance a través de la carrera.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle className="font-headline">Distribución de Materias</CardTitle>
            <CardDescription>Estado actual de todo tu plan de estudios.</CardDescription>
          </CardHeader>
          <CardContent className="h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle className="font-headline">Avance por Semestre</CardTitle>
            <CardDescription>Materias aprobadas vs total por ciclo.</CardDescription>
          </CardHeader>
          <CardContent className="h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={semesterData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                   cursor={{fill: 'transparent'}}
                   contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                />
                <Bar dataKey="approved" name="Aprobadas" fill="#2E69AC" radius={[4, 4, 0, 0]} />
                <Bar dataKey="total" name="Total" fill="#e2e8f0" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
      
      <Card className="shadow-sm">
        <CardHeader>
            <CardTitle className="font-headline">Metas Académicas</CardTitle>
            <CardDescription>Hitos importantes de tu formación.</CardDescription>
        </CardHeader>
        <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <GoalItem label="Créditos para Graduación" current={stats.approvedCredits} target={stats.totalCredits} unit="créd." />
                <GoalItem label="Carga de Grado (Sem 8-10)" current={SYLLABUS.filter(s => s.semester >= 8 && record[s.code] === 'approved').length} target={SYLLABUS.filter(s => s.semester >= 8).length} unit="mat." />
                <GoalItem label="Ciclo Básico (Sem 1-4)" current={SYLLABUS.filter(s => s.semester <= 4 && record[s.code] === 'approved').length} target={SYLLABUS.filter(s => s.semester <= 4).length} unit="mat." />
            </div>
        </CardContent>
      </Card>
    </div>
  );
}

function GoalItem({ label, current, target, unit }: { label: string, current: number, target: number, unit: string }) {
    const percentage = Math.round((current / target) * 100);
    return (
        <div className="space-y-2">
            <div className="flex justify-between text-sm">
                <span className="font-medium">{label}</span>
                <span className="text-muted-foreground">{current} / {target} {unit}</span>
            </div>
            <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                <div 
                    className="h-full bg-primary transition-all duration-1000" 
                    style={{ width: `${percentage}%` }}
                />
            </div>
            <p className="text-right text-[10px] text-muted-foreground font-bold">{percentage}%</p>
        </div>
    )
}
