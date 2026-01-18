import { cn } from '@/lib/utils';
import { TicketStatus } from '@/types/ticket';
import { Circle, Clock, CheckCircle2 } from 'lucide-react';

interface StatusBadgeProps {
  status: TicketStatus;
  size?: 'sm' | 'md';
}

const statusConfig = {
  open: {
    label: 'Open',
    icon: Circle,
    className: 'bg-status-open/15 text-status-open border-status-open/30'
  },
  'in-progress': {
    label: 'In Progress',
    icon: Clock,
    className: 'bg-status-progress/15 text-status-progress border-status-progress/30'
  },
  'in_progress': {
    label: 'In Progress',
    icon: Clock,
    className: 'bg-status-progress/15 text-status-progress border-status-progress/30'
  },
  closed: {
    label: 'Closed',
    icon: CheckCircle2,
    className: 'bg-status-closed/15 text-status-closed border-status-closed/30'
  }
};

export function StatusBadge({ status, size = 'md' }: StatusBadgeProps) {
  const config = statusConfig[status as keyof typeof statusConfig];
  
  if (!config) {
    return <span className="text-gray-500 text-sm">{status}</span>;
  }
  
  const Icon = config.icon;

  return (
    <span className={cn(
      'inline-flex items-center gap-1.5 rounded-full border font-medium',
      config.className,
      size === 'sm' ? 'px-2 py-0.5 text-xs' : 'px-3 py-1 text-sm'
    )}>
      <Icon className={size === 'sm' ? 'w-3 h-3' : 'w-3.5 h-3.5'} />
      {config.label}
    </span>
  );
}
