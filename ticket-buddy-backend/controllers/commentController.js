import Comment from '../models/Comment.js';
import Ticket from '../models/Ticket.js';

// @desc    Create a comment on a ticket
// @route   POST /api/comments
export const createComment = async (req, res) => {
  try {
    const { text, ticketId, isInternal } = req.body;

    if (!text || !ticketId) {
      return res.status(400).json({
        success: false,
        message: 'Please provide text and ticketId',
      });
    }

    // Check if ticket exists
    const ticket = await Ticket.findById(ticketId);
    if (!ticket) {
      return res.status(404).json({
        success: false,
        message: 'Ticket not found',
      });
    }

    // Check permissions - user can only comment on their own tickets
    if (req.user.role === 'user' && ticket.creator.toString() !== req.user.id && ticket.assignee?.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to comment on this ticket',
      });
    }

    // Internal comments only for support/admin
    const internalFlag = isInternal && (req.user.role === 'support' || req.user.role === 'admin');

    const comment = await Comment.create({
      text,
      author: req.user.id,
      ticket: ticketId,
      isInternal: internalFlag,
    });

    // Add comment to ticket
    ticket.comments.push(comment._id);
    await ticket.save();

    const populatedComment = await comment.populate('author', 'name email avatar');

    res.status(201).json({
      success: true,
      comment: populatedComment,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Get all comments for a ticket
// @route   GET /api/comments/:ticketId
export const getCommentsByTicket = async (req, res) => {
  try {
    const ticket = await Ticket.findById(req.params.ticketId);

    if (!ticket) {
      return res.status(404).json({
        success: false,
        message: 'Ticket not found',
      });
    }

    // Check permissions
    if (req.user.role === 'user' && ticket.creator.toString() !== req.user.id && ticket.assignee?.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to view comments',
      });
    }

    let query = { ticket: req.params.ticketId };

    // Regular users shouldn't see internal comments
    if (req.user.role === 'user') {
      query.isInternal = false;
    }

    const comments = await Comment.find(query)
      .populate('author', 'name email avatar')
      .sort('-createdAt');

    res.status(200).json({
      success: true,
      count: comments.length,
      comments,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Update a comment
// @route   PUT /api/comments/:id
export const updateComment = async (req, res) => {
  try {
    let comment = await Comment.findById(req.params.id);

    if (!comment) {
      return res.status(404).json({
        success: false,
        message: 'Comment not found',
      });
    }

    // Check authorization - only author can update
    if (comment.author.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update this comment',
      });
    }

    const { text } = req.body;

    if (text) {
      comment.text = text;
    }

    comment = await comment.save();

    const populatedComment = await Comment.findById(comment._id).populate('author', 'name email avatar');

    res.status(200).json({
      success: true,
      comment: populatedComment,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Delete a comment
// @route   DELETE /api/comments/:id
export const deleteComment = async (req, res) => {
  try {
    const comment = await Comment.findById(req.params.id);

    if (!comment) {
      return res.status(404).json({
        success: false,
        message: 'Comment not found',
      });
    }

    // Check authorization - only author or admin can delete
    if (comment.author.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to delete this comment',
      });
    }

    // Remove comment from ticket
    await Ticket.findByIdAndUpdate(comment.ticket, {
      $pull: { comments: comment._id },
    });

    await Comment.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: 'Comment deleted successfully',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
