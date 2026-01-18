import { Ticket } from '@/types/ticket';
import { StatusBadge } from './StatusBadge';
import { PriorityBadge } from './PriorityBadge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { MessageSquare, Clock } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

interface TicketCardProps {
  ticket: Ticket;
  onClick: (ticket: Ticket) => void;
}

export function TicketCard({ ticket, onClick }: TicketCardProps) {
  return (
    <div
      onClick={() => onClick(ticket)}
      className="group p-4 rounded-xl bg-card border border-border hover:border-primary/50 transition-all duration-200 cursor-pointer hover:shadow-glow animate-fade-in"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          {/* Header */}
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs font-mono text-muted-foreground">
              {ticket.id}
            </span>
            <StatusBadge status={ticket.status} size="sm" />
            <PriorityBadge priority={ticket.priority} size="sm" />
          </div>

          {/* Title */}
          <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-1">
            {ticket.title}
          </h3>

          {/* Description */}
          <p className="mt-1 text-sm text-muted-foreground line-clamp-2">
            {ticket.description}
          </p>

          {/* Footer */}
          <div className="flex items-center gap-4 mt-3">
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <Clock className="w-3.5 h-3.5" />
              {formatDistanceToNow(ticket.createdAt, { addSuffix: true })}
            </div>
            
            {ticket.comments.length > 0 && (
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <MessageSquare className="w-3.5 h-3.5" />
                {ticket.comments.length}
              </div>
            )}
          </div>
        </div>

        {/* Assigned User */}
        <div className="flex flex-col items-end gap-2">
          {ticket.assignedTo ? (
            <div className="flex items-center gap-2">
              <span className="text-xs text-muted-foreground hidden sm:block">
                {ticket.assignedTo.name}
              </span>
              <Avatar className="w-8 h-8 ring-2 ring-background">
                <AvatarImage src={ticket.assignedTo.avatar} alt={ticket.assignedTo.name} />
                <AvatarFallback className="text-xs bg-primary/20 text-primary">
                  {ticket.assignedTo.name.charAt(0)}
                </AvatarFallback>
              </Avatar>
            </div>
          ) : (
            <div className="w-8 h-8 rounded-full border-2 border-dashed border-border flex items-center justify-center">
              <span className="text-xs text-muted-foreground">?</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
