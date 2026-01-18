import { useState } from 'react';
import { Ticket, TicketStatus, Comment } from '@/types/ticket';
import { useAuth } from '@/contexts/AuthContext';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { StatusBadge } from './StatusBadge';
import { PriorityBadge } from './PriorityBadge';
import { format } from 'date-fns';
import { Send, User, Clock, Edit3 } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

interface TicketDetailModalProps {
  ticket: Ticket | null;
  onClose: () => void;
  onAddComment: (ticketId: string, content: string, isInternal?: boolean) => Promise<void>;
  onStatusChange: (ticketId: string, status: TicketStatus) => Promise<void>;
  onUpdateTicket?: (ticketId: string, updates: any) => Promise<void>;
}

export function TicketDetailModal({ 
  ticket, 
  onClose, 
  onAddComment,
  onStatusChange,
  onUpdateTicket
}: TicketDetailModalProps) {
  const { user } = useAuth();
  const [comment, setComment] = useState('');
  const [isInternal, setIsInternal] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!ticket) return null;

  const handleSubmitComment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!comment.trim()) return;
    
    setIsSubmitting(true);
    try {
      await onAddComment(ticket._id || ticket.id || '', comment, isInternal);
      setComment('');
      setIsInternal(false);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleStatusChange = async (value: string) => {
    setIsSubmitting(true);
    try {
      await onStatusChange(ticket._id || ticket.id || '', value as TicketStatus);
    } finally {
      setIsSubmitting(false);
    }
  };

  const canEditStatus = user?.role === 'admin' || user?.role === 'support';
  const canAddInternalComments = user?.role === 'admin' || user?.role === 'support';

  const getCommentsArray = () => {
    if (!ticket.comments) return [];
    if (Array.isArray(ticket.comments) && ticket.comments.length > 0) {
      if (typeof ticket.comments[0] === 'string') {
        return [];
      }
      return ticket.comments as Comment[];
    }
    return [];
  };

  const comments = getCommentsArray();

  return (
    <Dialog open={!!ticket} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[700px] max-h-[85vh] overflow-hidden flex flex-col bg-card border-border">
        <DialogHeader className="pb-4 border-b border-border">
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
            <span className="text-xs text-gray-500">{ticket._id}</span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              {format(new Date(ticket.createdAt), 'MMM d, yyyy h:mm a')}
            </span>
          </div>
          <DialogTitle className="text-xl text-foreground pr-8">
            {ticket.title}
          </DialogTitle>
          <div className="flex items-center gap-2 mt-3">
            <StatusBadge status={ticket.status} />
            <PriorityBadge priority={ticket.priority} />
          </div>
        </DialogHeader>

        <div className="flex-1 overflow-y-auto py-4 space-y-6">
          {/* Description */}
          <div>
            <h4 className="text-sm font-medium text-muted-foreground mb-2">Description</h4>
            <p className="text-foreground whitespace-pre-wrap">{ticket.description}</p>
          </div>

          {/* Meta */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <h4 className="text-sm font-medium text-muted-foreground mb-2">Created by</h4>
              <div className="flex items-center gap-2">
                <Avatar className="w-6 h-6">
                  <AvatarImage src={ticket.creator.avatar} />
                  <AvatarFallback>{ticket.creator.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <span className="text-sm text-foreground">{ticket.creator.name}</span>
              </div>
            </div>
            <div>
              <h4 className="text-sm font-medium text-muted-foreground mb-2">Assigned to</h4>
              {ticket.assignee ? (
                <div className="flex items-center gap-2">
                  <Avatar className="w-6 h-6">
                    <AvatarImage src={ticket.assignee.avatar} />
                    <AvatarFallback>{ticket.assignee.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <span className="text-sm text-foreground">{ticket.assignee.name}</span>
                </div>
              ) : (
                <span className="text-sm text-muted-foreground">Unassigned</span>
              )}
            </div>
          </div>

          {/* Status Change */}
          {canEditStatus && (
            <div>
              <h4 className="text-sm font-medium text-muted-foreground mb-2 flex items-center gap-2">
                <Edit3 className="w-3.5 h-3.5" />
                Update Status
              </h4>
              <Select 
                value={ticket.status} 
                onValueChange={handleStatusChange}
                disabled={isSubmitting}
              >
                <SelectTrigger className="w-[200px] bg-secondary border-border">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="open">Open</SelectItem>
                  <SelectItem value="in-progress">In Progress</SelectItem>
                  <SelectItem value="closed">Closed</SelectItem>
                </SelectContent>
              </Select>
            </div>
          )}

          {/* Comments */}
          <div>
            <h4 className="text-sm font-medium text-muted-foreground mb-3">
              Comments ({comments.length})
            </h4>
            <div className="space-y-4">
              {comments.length === 0 ? (
                <p className="text-sm text-muted-foreground italic">No comments yet</p>
              ) : (
                comments.map((c) => (
                  <div key={c.id} className="flex gap-3 animate-slide-up">
                    <Avatar className="w-8 h-8 flex-shrink-0">
                      <AvatarImage src={c.author?.avatar} />
                      <AvatarFallback>{c.author?.name?.charAt(0) || 'U'}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1 bg-secondary rounded-lg p-3">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-sm font-medium text-foreground">
                          {c.author?.name || 'Unknown'}
                        </span>
                        {c.isInternal && (
                          <span className="text-xs bg-yellow-100 text-yellow-800 px-2 py-0.5 rounded">
                            Internal
                          </span>
                        )}
                        <span className="text-xs text-muted-foreground">
                          {format(new Date(c.createdAt), 'MMM d, h:mm a')}
                        </span>
                      </div>
                      <p className="text-sm text-foreground">{c.text}</p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Add Comment */}
        <form onSubmit={handleSubmitComment} className="pt-4 border-t border-border">
          <div className="flex gap-3">
            <Avatar className="w-8 h-8 flex-shrink-0">
              <AvatarImage src={user?.avatar} />
              <AvatarFallback>{user?.name?.charAt(0) || 'U'}</AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <div className="flex gap-2 mb-2">
                <Textarea
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Add a comment..."
                  className="min-h-[80px] bg-secondary border-border focus:ring-2 focus:ring-primary/50 resize-none"
                  disabled={isSubmitting}
                />
                <Button 
                  type="submit" 
                  size="icon" 
                  className="h-10 w-10 gradient-primary hover:opacity-90 flex-shrink-0"
                  disabled={!comment.trim() || isSubmitting}
                >
                  <Send className="w-4 h-4" />
                </Button>
              </div>
              {canAddInternalComments && (
                <div className="flex items-center gap-2 text-xs">
                  <input
                    type="checkbox"
                    id="internal"
                    checked={isInternal}
                    onChange={(e) => setIsInternal(e.target.checked)}
                    className="rounded"
                  />
                  <label htmlFor="internal" className="text-muted-foreground">
                    Mark as internal comment
                  </label>
                </div>
              )}
            </div>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
