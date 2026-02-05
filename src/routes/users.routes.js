import express from 'express';
import * as userController from '../controllers/userController.js';
import * as bookingController from '../controllers/bookingController.js';

const router = express.Router();

/**
 * GET /users
 */
router.get('/', userController.getAllUsers);

/**
 * GET /users/:id
 */
router.get('/:id', userController.getUserById);

/**
 * POST /users
 */
router.post('/', userController.createUser);

/**
 * PUT /users/:id
 */
router.put('/:id', userController.updateUser);

/**
 * DELETE /users/:id
 */
router.delete('/:id', userController.deleteUser);

/**
 * GET /users/:id/bookings
 */
router.get('/:id/bookings', bookingController.getBookingsByUserId);

export default router;
