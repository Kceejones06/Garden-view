import express from 'express';
import {
  checkAvailabilityAPI,
  createBooking,
  getHotelBookings,
  getUserBookings
} from '../controllers/bookingController.js';

import { protect } from '../middleware/authMiddleware.js'; // ✅ Add this import

const bookingRouter = express.Router();

// Check room availability (public)
bookingRouter.post('/check-availability', checkAvailabilityAPI);

// Create a new booking (authenticated)
bookingRouter.post('/book', protect, createBooking);

// Get bookings for the logged-in user (authenticated)
bookingRouter.get('/user', protect, getUserBookings);

// Get bookings for hotel owned by logged-in user (authenticated)
bookingRouter.get('/hotel', protect, getHotelBookings);

export default bookingRouter;
