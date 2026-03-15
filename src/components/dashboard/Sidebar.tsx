
"use client"

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { 
  LayoutDashboard, 
  BookOpen, 
  CalendarCheck, 
  PieChart, 
  GraduationCap,
  LogOut,
  Moon,
  Sun
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useState, useEffect } from 'react';

const navItems = [
  { name: 'Panel Principal', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Malla Curricular', href: '/dashboard/curriculum', icon: BookOpen },
  { name: 'Planificador', href: '/dashboard/planner', icon: CalendarCheck },
  { name: 'Estadísticas', href: '/dashboard/stats', icon: PieChart },
  { name: 'Simulador Grado', href: '/dashboard/grad-simulator', icon: GraduationCap },
];

export function Sidebar({ onLogout }: { onLogout: () => void }) {
  const pathname = usePathname();
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') as 'light' | 'dark';
    if (savedTheme) {
      setTheme(savedTheme);
      document.documentElement.classList.toggle('dark', savedTheme === 'dark');
    }
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    document.documentElement.classList.toggle('dark', newTheme === 'dark');
  };

  return (
    <div className="flex h-full w-64 flex-col border-r bg-card shadow-sm transition-all">
      <div className="flex h-16 items-center px-6">
        <span className="font-headline text-2xl font-bold tracking-tight text-primary">SyllabusFlow</span>
      </div>
      
      <div className="flex-1 space-y-2 p-4">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;
          return (
            <Link key={item.href} href={item.href}>
              <span className={cn(
                "group flex items-center rounded-lg px-3 py-2.5 text-sm font-medium transition-all hover:bg-accent hover:text-accent-foreground",
                isActive ? "bg-primary text-primary-foreground shadow-md" : "text-muted-foreground"
              )}>
                <Icon className={cn("mr-3 h-5 w-5", isActive ? "text-primary-foreground" : "text-primary")} />
                {item.name}
              </span>
            </Link>
          );
        })}
      </div>

      <div className="p-4 border-t space-y-2">
        <Button 
          variant="ghost" 
          size="sm" 
          className="w-full justify-start text-muted-foreground hover:text-foreground"
          onClick={toggleTheme}
        >
          {theme === 'light' ? <Moon className="mr-3 h-5 w-5" /> : <Sun className="mr-3 h-5 w-5" />}
          Modo {theme === 'light' ? 'Oscuro' : 'Claro'}
        </Button>
        <Button 
          variant="ghost" 
          size="sm" 
          className="w-full justify-start text-destructive hover:bg-destructive/10 hover:text-destructive"
          onClick={onLogout}
        >
          <LogOut className="mr-3 h-5 w-5" />
          Cerrar Sesión
        </Button>
      </div>
    </div>
  );
}
