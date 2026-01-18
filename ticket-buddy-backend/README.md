# Ticket Buddy Backend

Issue Tracking System Backend built with Node.js, Express, and MongoDB.

## Features

- User authentication with JWT
- Role-based access control (admin, support, user)
- Create, read, update, delete tickets
- Comments on tickets
- Filter and sort tickets
- Ticket statistics

## Installation

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file with:
```
MONGODB_URI=mongodb://localhost:27017/ticket-buddy
JWT_SECRET=your-secret-key-change-in-production
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
```

3. Start the server:
```bash
npm run dev
```

## Optional: Seed Database

To populate the database with test data:

```bash
npm run seed
```

This creates:
- 3 test users (admin, support, user)
- 4 test tickets with different statuses and priorities
- 3 test comments

Test credentials:
- Admin: admin@example.com / admin123456
- Support: support@example.com / support123456
- User: user@example.com / user123456

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user
- `GET /api/auth/users` - Get all users (admin/support only)
- `GET /api/auth/users/:id` - Get user by ID
- `PUT /api/auth/profile` - Update profile

### Tickets
- `POST /api/tickets` - Create ticket
- `GET /api/tickets` - Get all tickets (with filters)
- `GET /api/tickets/:id` - Get ticket by ID
- `PUT /api/tickets/:id` - Update ticket
- `DELETE /api/tickets/:id` - Delete ticket
- `GET /api/tickets/stats/overview` - Get ticket statistics

### Comments
- `POST /api/comments` - Create comment
- `GET /api/comments/:ticketId` - Get comments for ticket
- `PUT /api/comments/:id` - Update comment
- `DELETE /api/comments/:id` - Delete comment

## Authentication

All protected routes require a JWT token in the Authorization header:
```
Authorization: Bearer <token>
```

## Role-Based Permissions

- **User:** Can create tickets, view own tickets, comment
- **Support:** Can view all tickets, assign tickets, change status, add internal notes
- **Admin:** Full system access

