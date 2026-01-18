import { Ticket, TicketFilters } from '@/types/ticket';
import { TicketCard } from './TicketCard';
import { Inbox } from 'lucide-react';

interface TicketListProps {
  tickets: Ticket[];
  filters: TicketFilters;
  onTicketClick: (ticket: Ticket) => void;
}

export function TicketList({ tickets, filters, onTicketClick }: TicketListProps) {
  // Filter tickets
  let filteredTickets = tickets.filter((ticket) => {
    if (filters.status !== 'all' && ticket.status !== filters.status) return false;
    if (filters.priority !== 'all' && ticket.priority !== filters.priority) return false;
    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      return (
        ticket.title.toLowerCase().includes(searchLower) ||
        ticket.description.toLowerCase().includes(searchLower) ||
        ticket.id.toLowerCase().includes(searchLower)
      );
    }
    return true;
  });

  // Sort tickets
  filteredTickets = [...filteredTickets].sort((a, b) => {
    switch (filters.sortBy) {
      case 'newest':
        return b.createdAt.getTime() - a.createdAt.getTime();
      case 'oldest':
        return a.createdAt.getTime() - b.createdAt.getTime();
      case 'priority':
        const priorityOrder = { high: 0, medium: 1, low: 2 };
        return priorityOrder[a.priority] - priorityOrder[b.priority];
      default:
        return 0;
    }
  });

  if (filteredTickets.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center animate-fade-in">
        <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
          <Inbox className="w-8 h-8 text-muted-foreground" />
        </div>
        <h3 className="text-lg font-medium text-foreground mb-1">No tickets found</h3>
        <p className="text-sm text-muted-foreground max-w-sm">
          {filters.search || filters.status !== 'all' || filters.priority !== 'all'
            ? 'Try adjusting your filters to see more results.'
            : 'Create your first ticket to get started.'}
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {filteredTickets.map((ticket) => (
        <TicketCard key={ticket.id} ticket={ticket} onClick={onTicketClick} />
      ))}
    </div>
  );
}
