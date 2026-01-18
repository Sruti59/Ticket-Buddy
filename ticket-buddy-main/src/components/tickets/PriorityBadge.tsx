import { cn } from '@/lib/utils';
import { TicketPriority } from '@/types/ticket';
import { AlertTriangle, ArrowUp, ArrowDown } from 'lucide-react';

interface PriorityBadgeProps {
  priority: TicketPriority;
  size?: 'sm' | 'md';
}

const priorityConfig = {
  high: {
    label: 'High',
    icon: AlertTriangle,
    className: 'bg-priority-high-bg text-priority-high'
  },
  medium: {
    label: 'Medium',
    icon: ArrowUp,
    className: 'bg-priority-medium-bg text-priority-medium'
  },
  low: {
    label: 'Low',
    icon: ArrowDown,
    className: 'bg-priority-low-bg text-priority-low'
  }
};

export function PriorityBadge({ priority, size = 'md' }: PriorityBadgeProps) {
  const config = priorityConfig[priority];
  const Icon = config.icon;

  return (
    <span className={cn(
      'inline-flex items-center gap-1 rounded-md font-medium',
      config.className,
      size === 'sm' ? 'px-1.5 py-0.5 text-xs' : 'px-2 py-1 text-sm'
    )}>
      <Icon className={size === 'sm' ? 'w-3 h-3' : 'w-3.5 h-3.5'} />
      {config.label}
    </span>
  );
}
