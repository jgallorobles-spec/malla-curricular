"use client"

import { useState } from 'react';
import { useAcademicStore } from '@/hooks/use-academic-store';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';
import { Info, AlertCircle, CalendarRange } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function PlannerPage() {
  const { record, getSyllabus } = useAcademicStore();
  const [selected, setSelected] = useState<string[]>([]);
  const syllabus = getSyllabus();

  const toggleSelection = (code: string) => {
    setSelected(prev => 
      prev.includes(code) ? prev.filter(c => c !== code) : [...prev, code]
    );
  };

  const getValidation = (code: string) => {
    const subject = syllabus.find(s => s.code === code);
    if (!subject) return { isValid: true, missing: [] };
    const missing = subject.prerequisites.filter(pre => record[pre] !== 'approved');
    return {
      isValid: missing.length === 0,
      missing
    };
  };

  const availableSubjects = syllabus.filter(s => record[s.code] !== 'approved' && record[s.code] !== 'registered');
  const selectedDetails = selected.map(code => syllabus.find(s => s.code === code)!).filter(Boolean);
  const totalCredits = selectedDetails.reduce((acc, s) => acc + s.credits, 0);
  const conflicts = selected.filter(code => !getValidation(code).isValid);

  return (
    <div className="space-y-6">
      <header>
        <h1 className="font-headline text-3xl font-bold tracking-tight">Planificador de Semestre</h1>
        <p className="text-muted-foreground">Selecciona las materias que deseas cursar y valida tus prerequisitos.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <Card className="shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <div>
                <CardTitle className="font-headline">Materias Disponibles</CardTitle>
                <CardDescription>Materias aún no cursadas o aprobadas.</CardDescription>
              </div>
              <CalendarRange className="h-5 w-5 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="max-h-[600px] overflow-y-auto pr-2 space-y-1">
                {availableSubjects.map(s => {
                  const validation = getValidation(s.code);
                  return (
                    <div 
                      key={s.code} 
                      className={`flex items-start gap-4 p-3 rounded-lg border transition-all ${selected.includes(s.code) ? 'bg-primary/5 border-primary' : 'hover:bg-accent'}`}
                    >
                      <Checkbox 
                        id={s.code} 
                        checked={selected.includes(s.code)} 
                        onCheckedChange={() => toggleSelection(s.code)}
                        className="mt-1"
                      />
                      <label htmlFor={s.code} className="flex-1 cursor-pointer">
                        <div className="flex justify-between items-start">
                          <div>
                            <p className="font-semibold text-sm">{s.name}</p>
                            <p className="text-xs text-muted-foreground font-mono">{s.code} • Semestre {s.semester}</p>
                          </div>
                          <Badge variant="secondary" className="text-[10px]">{s.credits} Créd.</Badge>
                        </div>
                        {!validation.isValid && (
                          <div className="mt-2 flex items-center gap-1.5 text-[10px] text-destructive font-medium">
                            <AlertCircle className="h-3 w-3" />
                            Faltan: {validation.missing.join(', ')}
                          </div>
                        )}
                      </label>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="shadow-md sticky top-8">
            <CardHeader>
              <CardTitle className="font-headline">Resumen de Plan</CardTitle>
              <CardDescription>Carga académica proyectada.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex justify-between items-center py-4 border-y">
                <div>
                  <p className="text-3xl font-bold text-primary">{totalCredits}</p>
                  <p className="text-xs text-muted-foreground uppercase">Créditos Totales</p>
                </div>
                <div className="text-right">
                  <p className="text-3xl font-bold">{selected.length}</p>
                  <p className="text-xs text-muted-foreground uppercase">Materias</p>
                </div>
              </div>

              {selected.length === 0 ? (
                <div className="py-10 text-center text-muted-foreground">
                  <Info className="h-8 w-8 mx-auto mb-2 opacity-20" />
                  <p className="text-sm italic">No has seleccionado materias aún.</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {selectedDetails.map(s => (
                    <div key={s.code} className="flex items-center justify-between text-sm">
                      <span className="truncate">{s.name}</span>
                      <Badge variant={getValidation(s.code).isValid ? 'outline' : 'destructive'} className="text-[9px]">
                        {getValidation(s.code).isValid ? 'OK' : 'Bloqueado'}
                      </Badge>
                    </div>
                  ))}
                </div>
              )}

              {conflicts.length > 0 && (
                <Alert variant="destructive">
                  <AlertCircle className="h-4 w-4" />
                  <AlertTitle>¡Atención!</AlertTitle>
                  <AlertDescription className="text-xs">
                    Tienes {conflicts.length} materias seleccionadas cuyos prerequisitos no han sido aprobados.
                  </AlertDescription>
                </Alert>
              )}

              <Button className="w-full" disabled={selected.length === 0 || conflicts.length > 0}>
                Guardar Plan
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
