import { Ticket, User, Comment } from '@/types/ticket';

export const mockUsers: User[] = [
  {
    id: '1',
    name: 'Alex Johnson',
    email: 'alex@example.com',
    role: 'admin',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex'
  },
  {
    id: '2',
    name: 'Sarah Chen',
    email: 'sarah@example.com',
    role: 'support',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah'
  },
  {
    id: '3',
    name: 'Mike Wilson',
    email: 'mike@example.com',
    role: 'user',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Mike'
  },
  {
    id: '4',
    name: 'Emma Davis',
    email: 'emma@example.com',
    role: 'user',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emma'
  }
];

export const mockTickets: Ticket[] = [
  {
    id: 'TKT-001',
    title: 'Login page not loading on mobile devices',
    description: 'Users are reporting that the login page fails to load properly on iOS Safari. The page shows a blank white screen instead of the login form.',
    status: 'open',
    priority: 'high',
    createdBy: mockUsers[2],
    assignedTo: mockUsers[1],
    comments: [
      {
        id: 'c1',
        ticketId: 'TKT-001',
        userId: '2',
        user: mockUsers[1],
        content: 'I can reproduce this issue on iPhone 14. Looking into it now.',
        createdAt: new Date('2025-01-16T10:30:00')
      }
    ],
    createdAt: new Date('2025-01-15T09:00:00'),
    updatedAt: new Date('2025-01-16T10:30:00')
  },
  {
    id: 'TKT-002',
    title: 'Feature request: Dark mode support',
    description: 'Would love to see a dark mode option for the dashboard. It would help reduce eye strain during late night work sessions.',
    status: 'in_progress',
    priority: 'medium',
    createdBy: mockUsers[3],
    assignedTo: mockUsers[0],
    comments: [],
    createdAt: new Date('2025-01-14T14:20:00'),
    updatedAt: new Date('2025-01-15T11:00:00')
  },
  {
    id: 'TKT-003',
    title: 'Password reset email not being received',
    description: 'Several users have reported not receiving password reset emails. Checked spam folders but nothing there.',
    status: 'open',
    priority: 'high',
    createdBy: mockUsers[2],
    assignedTo: mockUsers[1],
    comments: [
      {
        id: 'c2',
        ticketId: 'TKT-003',
        userId: '1',
        user: mockUsers[0],
        content: 'Checking email service logs to identify the issue.',
        createdAt: new Date('2025-01-16T08:15:00')
      },
      {
        id: 'c3',
        ticketId: 'TKT-003',
        userId: '2',
        user: mockUsers[1],
        content: 'Found it - there was a misconfiguration in the SMTP settings. Fixing now.',
        createdAt: new Date('2025-01-16T09:45:00')
      }
    ],
    createdAt: new Date('2025-01-16T07:00:00'),
    updatedAt: new Date('2025-01-16T09:45:00')
  },
  {
    id: 'TKT-004',
    title: 'Update documentation for API v2',
    description: 'The API documentation needs to be updated to reflect the changes in version 2.0, including new endpoints and deprecated methods.',
    status: 'closed',
    priority: 'low',
    createdBy: mockUsers[0],
    comments: [],
    createdAt: new Date('2025-01-10T16:00:00'),
    updatedAt: new Date('2025-01-13T10:00:00')
  },
  {
    id: 'TKT-005',
    title: 'Dashboard charts not displaying correctly',
    description: 'The pie chart on the analytics dashboard is showing incorrect percentages. Total adds up to more than 100%.',
    status: 'in_progress',
    priority: 'medium',
    createdBy: mockUsers[3],
    assignedTo: mockUsers[1],
    comments: [],
    createdAt: new Date('2025-01-15T11:30:00'),
    updatedAt: new Date('2025-01-16T14:00:00')
  },
  {
    id: 'TKT-006',
    title: 'Add export to CSV functionality',
    description: 'Users need the ability to export their data to CSV format for reporting purposes.',
    status: 'open',
    priority: 'low',
    createdBy: mockUsers[2],
    comments: [],
    createdAt: new Date('2025-01-17T08:00:00'),
    updatedAt: new Date('2025-01-17T08:00:00')
  },
  {
    id: 'TKT-007',
    title: 'Server timeout during file upload',
    description: 'Large file uploads (>50MB) are causing server timeouts. Need to implement chunked upload or increase timeout limits.',
    status: 'open',
    priority: 'high',
    createdBy: mockUsers[3],
    assignedTo: mockUsers[0],
    comments: [],
    createdAt: new Date('2025-01-17T06:00:00'),
    updatedAt: new Date('2025-01-17T06:00:00')
  }
];

export const currentUser = mockUsers[0]; // Admin user for demo
