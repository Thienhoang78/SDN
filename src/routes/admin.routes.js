import express from 'express';
import * as adminController from '../controllers/adminController.js';

const router = express.Router();

/**
 * GET /admin/bookings/summary
 */
router.get('/bookings/summary', adminController.getBookingSummary);

export default router;
