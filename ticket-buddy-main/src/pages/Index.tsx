import { useState, useEffect } from 'react';
import { Sidebar } from '@/components/layout/Sidebar';
import { Header } from '@/components/layout/Header';
import { TicketList } from '@/components/tickets/TicketList';
import { TicketStats } from '@/components/tickets/TicketStats';
import { CreateTicketModal } from '@/components/tickets/CreateTicketModal';
import { TicketDetailModal } from '@/components/tickets/TicketDetailModal';
import { Ticket, TicketFilters, TicketPriority, TicketStatus } from '@/types/ticket';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/contexts/AuthContext';
import { ticketsAPI, commentsAPI } from '@/lib/api';

const Index = () => {
  const { user } = useAuth();
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [selectedTicket, setSelectedTicket] = useState<Ticket | null>(null);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [filters, setFilters] = useState<TicketFilters>({
    status: 'all',
    priority: 'all',
    sortBy: '-createdAt',
    search: ''
  });
  const { toast } = useToast();

  // Fetch tickets
  const fetchTickets = async () => {
    try {
      setIsLoading(true);
      const queryParams: any = {};
      
      if (filters.status !== 'all') {
        queryParams.status = filters.status;
      }
      if (filters.priority !== 'all') {
        queryParams.priority = filters.priority;
      }
      if (filters.search) {
        queryParams.search = filters.search;
      }
      queryParams.sortBy = filters.sortBy;

      const response: any = await ticketsAPI.getAllTickets(queryParams);
      setTickets(response.tickets);
    } catch (error: any) {
      toast({
        title: 'Error',
        description: 'Failed to load tickets',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  // Fetch tickets when filters change
  useEffect(() => {
    fetchTickets();
  }, [filters]);

  // Fetch selected ticket details
  useEffect(() => {
    if (selectedTicket && selectedTicket._id) {
      ticketsAPI
        .getTicketById(selectedTicket._id)
        .then((response: any) => {
          setSelectedTicket(response.ticket);
        })
        .catch(() => {
          toast({
            title: 'Error',
            description: 'Failed to load ticket details',
            variant: 'destructive',
          });
        });
    }
  }, [selectedTicket?._id]);

  const handleCreateTicket = async (data: {
    title: string;
    description: string;
    priority: TicketPriority;
    category?: string;
    tags?: string[];
  }) => {
    try {
      const response: any = await ticketsAPI.createTicket({
        title: data.title,
        description: data.description,
        priority: data.priority,
        category: data.category,
        tags: data.tags,
      });

      setTickets([response.ticket, ...tickets]);
      setIsCreateModalOpen(false);
      toast({
        title: 'Ticket created',
        description: `Ticket has been created successfully.`
      });
    } catch (error: any) {
      toast({
        title: 'Error',
        description: error.message || 'Failed to create ticket',
        variant: 'destructive',
      });
    }
  };

  const handleAddComment = async (ticketId: string, content: string, isInternal: boolean = false) => {
    try {
      const response: any = await commentsAPI.createComment({
        text: content,
        ticketId,
        isInternal,
      });

      // Update the selected ticket with the new comment
      if (selectedTicket && selectedTicket._id === ticketId) {
        const updatedTicket = await ticketsAPI.getTicketById(ticketId);
        setSelectedTicket((updatedTicket as any).ticket);
      }

      toast({
        title: 'Comment added',
        description: 'Your comment has been added to the ticket.'
      });
    } catch (error: any) {
      toast({
        title: 'Error',
        description: error.message || 'Failed to add comment',
        variant: 'destructive',
      });
    }
  };

  const handleStatusChange = async (ticketId: string, status: TicketStatus) => {
    try {
      const response: any = await ticketsAPI.updateTicket(ticketId, { status });

      setTickets(tickets.map(ticket => {
        if (ticket._id === ticketId) {
          return response.ticket;
        }
        return ticket;
      }));

      if (selectedTicket && selectedTicket._id === ticketId) {
        setSelectedTicket(response.ticket);
      }

      toast({
        title: 'Status updated',
        description: `Ticket status changed to ${status.replace('-', ' ')}.`
      });
    } catch (error: any) {
      toast({
        title: 'Error',
        description: error.message || 'Failed to update ticket',
        variant: 'destructive',
      });
    }
  };

  const handleUpdateTicket = async (ticketId: string, updates: any) => {
    try {
      const response: any = await ticketsAPI.updateTicket(ticketId, updates);

      setTickets(tickets.map(ticket => {
        if (ticket._id === ticketId) {
          return response.ticket;
        }
        return ticket;
      }));

      setSelectedTicket(response.ticket);

      toast({
        title: 'Ticket updated',
        description: 'Ticket has been updated successfully.'
      });
    } catch (error: any) {
      toast({
        title: 'Error',
        description: error.message || 'Failed to update ticket',
        variant: 'destructive',
      });
    }
  };

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar onCreateTicket={() => setIsCreateModalOpen(true)} />
      
      <main className="flex-1 flex flex-col min-h-screen">
        <Header 
          filters={filters} 
          onFiltersChange={setFilters} 
          ticketCount={tickets.length}
        />

        <div className="flex-1 p-6">
          <TicketStats tickets={tickets} />
          {isLoading ? (
            <div className="text-center py-8">Loading tickets...</div>
          ) : (
            <TicketList 
              tickets={tickets} 
              filters={filters} 
              onTicketClick={setSelectedTicket}
            />
          )}
        </div>
      </main>

      <CreateTicketModal
        open={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onSubmit={handleCreateTicket}
      />

      <TicketDetailModal
        ticket={selectedTicket}
        onClose={() => setSelectedTicket(null)}
        onAddComment={handleAddComment}
        onStatusChange={handleStatusChange}
        onUpdateTicket={handleUpdateTicket}
      />
    </div>
  );
};

export default Index;

