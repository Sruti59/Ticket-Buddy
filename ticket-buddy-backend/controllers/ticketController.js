import Ticket from '../models/Ticket.js';
import Comment from '../models/Comment.js';

// @desc    Create a new ticket
// @route   POST /api/tickets
export const createTicket = async (req, res) => {
  try {
    const { title, description, priority, category, tags } = req.body;

    if (!title || !description) {
      return res.status(400).json({
        success: false,
        message: 'Please provide title and description',
      });
    }

    const ticket = await Ticket.create({
      title,
      description,
      priority: priority || 'medium',
      category: category || 'General',
      tags: tags || [],
      creator: req.user.id,
      status: 'open',
    });

    const populatedTicket = await ticket.populate('creator', 'name email avatar');

    res.status(201).json({
      success: true,
      ticket: populatedTicket,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Get all tickets with filters and sorting
// @route   GET /api/tickets
export const getAllTickets = async (req, res) => {
  try {
    const { status, priority, assignee, search, page = 1, limit = 10, sortBy = '-createdAt' } = req.query;

    let query = {};

    if (status) query.status = status;
    if (priority) query.priority = priority;
    if (assignee) query.assignee = assignee;

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
      ];
    }

    // Allow non-admin users to see only their created tickets and assigned tickets
    if (req.user.role === 'user') {
      query.$or = [{ creator: req.user.id }, { assignee: req.user.id }];
    }

    const skip = (page - 1) * limit;

    const tickets = await Ticket.find(query)
      .populate('creator', 'name email avatar')
      .populate('assignee', 'name email avatar')
      .populate({
        path: 'comments',
        populate: {
          path: 'author',
          select: 'name email avatar',
        },
      })
      .sort(sortBy)
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Ticket.countDocuments(query);

    res.status(200).json({
      success: true,
      count: tickets.length,
      total,
      page: parseInt(page),
      pages: Math.ceil(total / limit),
      tickets,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Get ticket by ID
// @route   GET /api/tickets/:id
export const getTicketById = async (req, res) => {
  try {
    const ticket = await Ticket.findById(req.params.id)
      .populate('creator', 'name email avatar')
      .populate('assignee', 'name email avatar')
      .populate({
        path: 'comments',
        populate: {
          path: 'author',
          select: 'name email avatar',
        },
      });

    if (!ticket) {
      return res.status(404).json({
        success: false,
        message: 'Ticket not found',
      });
    }

    // Check permissions - user can only view their own tickets unless support/admin
    if (req.user.role === 'user' && ticket.creator.toString() !== req.user.id && ticket.assignee?.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to view this ticket',
      });
    }

    res.status(200).json({
      success: true,
      ticket,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Update ticket
// @route   PUT /api/tickets/:id
export const updateTicket = async (req, res) => {
  try {
    let ticket = await Ticket.findById(req.params.id);

    if (!ticket) {
      return res.status(404).json({
        success: false,
        message: 'Ticket not found',
      });
    }

    // Check authorization - creator or assigned support/admin can update
    if (ticket.creator.toString() !== req.user.id && req.user.role === 'user') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update this ticket',
      });
    }

    const { title, description, status, priority, assignee, category, tags, resolution } = req.body;

    if (title) ticket.title = title;
    if (description) ticket.description = description;
    if (status) ticket.status = status;
    if (priority) ticket.priority = priority;
    if (category) ticket.category = category;
    if (tags) ticket.tags = tags;
    if (resolution) ticket.resolution = resolution;

    // Only support/admin can assign tickets
    if (assignee && (req.user.role === 'support' || req.user.role === 'admin')) {
      ticket.assignee = assignee;
    }

    // Set closedAt when status is closed
    if (status === 'closed' && ticket.status !== 'closed') {
      ticket.closedAt = new Date();
    }

    ticket = await ticket.save();

    const populatedTicket = await Ticket.findById(ticket._id)
      .populate('creator', 'name email avatar')
      .populate('assignee', 'name email avatar')
      .populate({
        path: 'comments',
        populate: {
          path: 'author',
          select: 'name email avatar',
        },
      });

    res.status(200).json({
      success: true,
      ticket: populatedTicket,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Delete ticket
// @route   DELETE /api/tickets/:id
export const deleteTicket = async (req, res) => {
  try {
    const ticket = await Ticket.findById(req.params.id);

    if (!ticket) {
      return res.status(404).json({
        success: false,
        message: 'Ticket not found',
      });
    }

    // Only creator or admin can delete
    if (ticket.creator.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to delete this ticket',
      });
    }

    // Delete all associated comments
    await Comment.deleteMany({ ticket: ticket._id });

    await Ticket.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: 'Ticket deleted successfully',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Get ticket statistics
// @route   GET /api/tickets/stats/overview
export const getTicketStats = async (req, res) => {
  try {
    const totalTickets = await Ticket.countDocuments();
    const openTickets = await Ticket.countDocuments({ status: 'open' });
    const inProgressTickets = await Ticket.countDocuments({ status: 'in-progress' });
    const closedTickets = await Ticket.countDocuments({ status: 'closed' });

    const priorityStats = await Ticket.aggregate([
      {
        $group: {
          _id: '$priority',
          count: { $sum: 1 },
        },
      },
    ]);

    res.status(200).json({
      success: true,
      stats: {
        total: totalTickets,
        open: openTickets,
        inProgress: inProgressTickets,
        closed: closedTickets,
        byPriority: priorityStats,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
