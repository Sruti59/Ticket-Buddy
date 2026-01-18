import express from 'express';
import {
  createComment,
  getCommentsByTicket,
  updateComment,
  deleteComment,
} from '../controllers/commentController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.post('/', protect, createComment);
router.get('/:ticketId', protect, getCommentsByTicket);
router.put('/:id', protect, updateComment);
router.delete('/:id', protect, deleteComment);

export default router;
