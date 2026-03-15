"use client"

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAcademicStore } from '@/hooks/use-academic-store';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select';
import { GraduationCap, User, Fingerprint, Briefcase } from 'lucide-react';
import { CAREERS } from '@/data/curriculum';

export default function LoginPage() {
  const [name, setName] = useState('');
  const [regNum, setRegNum] = useState('');
  const [careerId, setCareerId] = useState('');
  const { student, login, isLoaded } = useAcademicStore();
  const router = useRouter();

  useEffect(() => {
    if (isLoaded && student) {
      router.push('/dashboard');
    }
  }, [isLoaded, student, router]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && regNum && careerId) {
      login(name, regNum, careerId);
      router.push('/dashboard');
    }
  };

  if (!isLoaded) return null;

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4 py-12 sm:px-6 lg:px-8 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 via-background to-background">
      <div className="w-full max-w-md space-y-8 animate-fade-in">
        <div className="text-center">
          <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-primary shadow-lg mb-4">
            <GraduationCap className="h-10 w-10 text-primary-foreground" />
          </div>
          <h1 className="font-headline text-4xl font-extrabold tracking-tight text-foreground">
            SyllabusFlow
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Gestión de Seguimiento Académico
          </p>
        </div>

        <Card className="border-none shadow-2xl">
          <CardHeader>
            <CardTitle className="text-xl font-headline">Bienvenido de nuevo</CardTitle>
            <CardDescription>Ingresa tus datos para acceder a tu historial académico.</CardDescription>
          </CardHeader>
          <form onSubmit={handleSubmit}>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="relative">
                  <User className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input 
                    placeholder="Nombre completo" 
                    className="pl-10" 
                    required 
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <div className="relative">
                  <Fingerprint className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input 
                    type="password" 
                    placeholder="Registro Universitario" 
                    className="pl-10" 
                    required 
                    value={regNum}
                    onChange={(e) => setRegNum(e.target.value)}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Select value={careerId} onValueChange={setCareerId} required>
                  <SelectTrigger className="w-full">
                    <div className="flex items-center gap-2">
                      <Briefcase className="h-4 w-4 text-muted-foreground" />
                      <SelectValue placeholder="Selecciona tu Carrera" />
                    </div>
                  </SelectTrigger>
                  <SelectContent>
                    {CAREERS.map(career => (
                      <SelectItem key={career.id} value={career.id}>
                        {career.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
            <CardFooter>
              <Button className="w-full font-headline text-base" type="submit" disabled={!name || !regNum || !careerId}>
                Iniciar Sesión
              </Button>
            </CardFooter>
          </form>
        </Card>
        
        <p className="text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} SyllabusFlow. Todos los derechos reservados.
        </p>
      </div>
    </div>
  );
}
