
"use client"

import { Subject, SubjectStatus } from '@/lib/types';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { cn } from '@/lib/utils';
import { BookMarked, CheckCircle2, Circle, XCircle } from 'lucide-react';

const statusConfig = {
  none: { label: 'No inscrita', color: 'bg-slate-500', icon: Circle },
  registered: { label: 'Registrada', color: 'bg-blue-500', icon: BookMarked },
  approved: { label: 'Aprobada', color: 'bg-emerald-500', icon: CheckCircle2 },
  failed: { label: 'Aplazada', color: 'bg-rose-500', icon: XCircle },
};

export function SubjectCard({ 
  subject, 
  status, 
  onStatusChange 
}: { 
  subject: Subject; 
  status: SubjectStatus; 
  onStatusChange: (status: SubjectStatus) => void 
}) {
  const config = statusConfig[status || 'none'];
  const Icon = config.icon;

  return (
    <Card className={cn(
      "group relative overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1 border-l-4",
      status === 'approved' ? "border-l-emerald-500 bg-emerald-50/10" :
      status === 'registered' ? "border-l-blue-500 bg-blue-50/10" :
      status === 'failed' ? "border-l-rose-500 bg-rose-50/10" : "border-l-slate-300"
    )}>
      <CardContent className="p-4">
        <div className="flex justify-between items-start mb-2">
          <Badge variant="outline" className="text-[10px] font-mono font-bold uppercase tracking-wider text-muted-foreground">
            {subject.code}
          </Badge>
          <div className="flex items-center gap-1.5">
             <span className="text-[10px] font-medium text-muted-foreground uppercase">Créditos: {subject.credits}</span>
          </div>
        </div>
        
        <h3 className="font-headline font-semibold text-lg line-clamp-2 min-h-[3.5rem] mb-4">
          {subject.name}
        </h3>

        <div className="space-y-4">
          <div className="flex flex-wrap gap-1">
            {subject.prerequisites.length > 0 ? (
              subject.prerequisites.map(pre => (
                <span key={pre} className="text-[9px] bg-muted px-1.5 py-0.5 rounded text-muted-foreground font-mono">
                  {pre}
                </span>
              ))
            ) : (
              <span className="text-[9px] text-muted-foreground italic">Sin prerequisitos</span>
            )}
          </div>

          <div className="flex items-center justify-between gap-2 pt-2 border-t">
            <div className="flex items-center gap-2">
              <div className={cn("h-2 w-2 rounded-full", config.color)} />
              <span className="text-xs font-medium text-muted-foreground">{config.label}</span>
            </div>
            
            <Select value={status} onValueChange={(val) => onStatusChange(val as SubjectStatus)}>
              <SelectTrigger className="w-auto h-8 text-[11px] font-medium border-none bg-accent/50 group-hover:bg-accent transition-colors">
                <SelectValue placeholder="Estado" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="none">No inscrita</SelectItem>
                <SelectItem value="registered">Registrada</SelectItem>
                <SelectItem value="approved">Aprobada</SelectItem>
                <SelectItem value="failed">Aplazada</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
