import { Ticket } from '@/types/ticket';
import { Circle, Clock, CheckCircle2, AlertTriangle } from 'lucide-react';

interface TicketStatsProps {
  tickets: Ticket[];
}

export function TicketStats({ tickets }: TicketStatsProps) {
  const stats = [
    {
      label: 'Open',
      value: tickets.filter(t => t.status === 'open').length,
      icon: Circle,
      className: 'text-status-open bg-status-open/10',
      iconClassName: 'text-status-open'
    },
    {
      label: 'In Progress',
      value: tickets.filter(t => t.status === 'in_progress').length,
      icon: Clock,
      className: 'text-status-progress bg-status-progress/10',
      iconClassName: 'text-status-progress'
    },
    {
      label: 'Closed',
      value: tickets.filter(t => t.status === 'closed').length,
      icon: CheckCircle2,
      className: 'text-status-closed bg-status-closed/10',
      iconClassName: 'text-status-closed'
    },
    {
      label: 'High Priority',
      value: tickets.filter(t => t.priority === 'high' && t.status !== 'closed').length,
      icon: AlertTriangle,
      className: 'text-priority-high bg-priority-high/10',
      iconClassName: 'text-priority-high'
    }
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="p-4 rounded-xl bg-card border border-border animate-fade-in"
        >
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${stat.className}`}>
              <stat.icon className={`w-5 h-5 ${stat.iconClassName}`} />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{stat.value}</p>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
