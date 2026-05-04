import express from 'express';
import { protect } from '../middleware/authMiddleware.js';
import { upload } from '../middleware/uploadMiddleware.js';
import { 
  createBooking, 
  getMyBookings, 
  payBooking, 
  returnBooking, 
  createTestimonial 
} from '../controllers/customerController.js';

const router = express.Router();

// Middleware to ensure user is logged in
router.use(protect);

// Booking routes
router.post('/bookings', upload.single('guaranteeFile'), createBooking);
router.get('/bookings', getMyBookings);
router.put('/bookings/:id/pay', upload.single('paymentProof'), payBooking);
router.put('/bookings/:id/return', returnBooking);

// Testimonial routes
router.post('/testimonials', createTestimonial);

export default router;
