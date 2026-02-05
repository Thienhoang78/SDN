import express from 'express';
import * as bookingController from '../controllers/bookingController.js';

const router = express.Router();

/**
 * GET /bookings
 */
router.get('/', bookingController.getAllBookings);

/**
 * GET /bookings/:id
 * Xem chi tiết booking (populate user + car)
 */
router.get('/:id', bookingController.getBookingById);

/**
 * POST /bookings
 */
router.post('/', bookingController.createBooking);

/**
 * PUT /bookings/:id
 */
router.put('/:id', bookingController.updateBooking);

/**
 * DELETE /bookings/:id
 */
router.delete('/:id', bookingController.deleteBooking);

export default router;
