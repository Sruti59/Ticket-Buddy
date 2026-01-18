import express from 'express';
import {
  register,
  login,
  getMe,
  getAllUsers,
  getUserById,
  updateProfile,
} from '../controllers/authController.js';
import { protect, authorize } from '../middleware/auth.js';

const router = express.Router();

router.post('/register', register);
router.post('/login', login);
router.get('/me', protect, getMe);
router.get('/users', protect, authorize('admin', 'support'), getAllUsers);
router.get('/users/:id', protect, getUserById);
router.put('/profile', protect, updateProfile);

export default router;
