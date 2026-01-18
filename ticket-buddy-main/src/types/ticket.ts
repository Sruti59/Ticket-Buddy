export type TicketStatus = 'open' | 'in-progress' | 'closed';
export type TicketPriority = 'low' | 'medium' | 'high' | 'critical';
export type UserRole = 'admin' | 'support' | 'user';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  department?: string;
}

export interface Comment {
  id: string;
  text: string;
  author: User;
  ticket: string;
  isInternal?: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Ticket {
  id?: string;
  _id?: string;
  title: string;
  description: string;
  status: TicketStatus;
  priority: TicketPriority;
  creator: User;
  assignee?: User;
  comments: Comment[] | string[];
  category?: string;
  tags?: string[];
  resolution?: string;
  createdAt: string;
  updatedAt: string;
  closedAt?: string;
}

export interface TicketFilters {
  status: TicketStatus | 'all';
  priority: TicketPriority | 'all';
  sortBy: string;
  search: string;
  assignee?: string;
}

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  department?: string;
}

