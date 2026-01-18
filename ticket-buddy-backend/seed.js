import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './models/User.js';
import Ticket from './models/Ticket.js';
import Comment from './models/Comment.js';
import connectDB from './config/db.js';

dotenv.config();

const seedDatabase = async () => {
  try {
    await connectDB();

    // Clear existing data
    await User.deleteMany({});
    await Ticket.deleteMany({});
    await Comment.deleteMany({});

    // Create test users
    const adminUser = await User.create({
      name: 'Admin User',
      email: 'admin@example.com',
      password: 'admin123456',
      role: 'admin',
      department: 'Management',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=admin',
    });

    const supportUser = await User.create({
      name: 'Support Agent',
      email: 'support@example.com',
      password: 'support123456',
      role: 'support',
      department: 'Support',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=support',
    });

    const regularUser = await User.create({
      name: 'Regular User',
      email: 'user@example.com',
      password: 'user123456',
      role: 'user',
      department: 'Engineering',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=user',
    });

    // Create test tickets
    const ticket1 = await Ticket.create({
      title: 'Login page not responding',
      description: 'The login page shows a blank screen when accessed from Safari on iPhone',
      status: 'open',
      priority: 'critical',
      creator: regularUser._id,
      assignee: supportUser._id,
      category: 'Bug',
      tags: ['frontend', 'critical', 'ios'],
    });

    const ticket2 = await Ticket.create({
      title: 'Add dark mode support',
      description: 'Users are requesting a dark mode theme for better accessibility',
      status: 'in-progress',
      priority: 'high',
      creator: regularUser._id,
      assignee: supportUser._id,
      category: 'Feature',
      tags: ['frontend', 'enhancement'],
    });

    const ticket3 = await Ticket.create({
      title: 'Database optimization needed',
      description: 'Query performance has degraded since the last update',
      status: 'open',
      priority: 'high',
      creator: adminUser._id,
      category: 'Performance',
      tags: ['backend', 'database'],
    });

    const ticket4 = await Ticket.create({
      title: 'Update documentation',
      description: 'API documentation is outdated and needs to be refreshed',
      status: 'closed',
      priority: 'medium',
      creator: supportUser._id,
      category: 'Documentation',
      tags: ['docs'],
      closedAt: new Date(),
    });

    // Create test comments
    await Comment.create({
      text: 'I can reproduce this issue on Chrome as well',
      author: supportUser._id,
      ticket: ticket1._id,
      isInternal: false,
    });

    await Comment.create({
      text: 'Likely a JavaScript compatibility issue. Need to check Safari version',
      author: supportUser._id,
      ticket: ticket1._id,
      isInternal: true,
    });

    await Comment.create({
      text: 'Already started working on the dark mode implementation',
      author: supportUser._id,
      ticket: ticket2._id,
      isInternal: false,
    });

    console.log('✅ Database seeded successfully!');
    console.log('\nTest Accounts:');
    console.log('Admin: admin@example.com / admin123456');
    console.log('Support: support@example.com / support123456');
    console.log('User: user@example.com / user123456');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
