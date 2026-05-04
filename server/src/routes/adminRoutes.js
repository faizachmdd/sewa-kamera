import express from 'express';
import { getStats, getUsers, getBookings, updateBookingStatus } from '../controllers/adminController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(protect, admin); // Apply to all routes in this file

router.get('/stats', getStats);
router.get('/users', getUsers);
router.get('/bookings', getBookings);
router.put('/bookings/:id', updateBookingStatus);

export default router;
