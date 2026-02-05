import express from 'express';
import * as ownerController from '../controllers/ownerController.js';

const router = express.Router();

/**
 * GET /owner/bookings
 */
router.get('/bookings', ownerController.getOwnerBookings);

export default router;