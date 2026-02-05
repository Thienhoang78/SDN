import express from 'express';
import * as carController from '../controllers/carController.js';

const router = express.Router();

/**
 * GET /cars
 */
router.get('/', carController.getAllCars);

/**
 * GET /cars/available/search
 */
router.get('/available/search', carController.getAvailableCars);

/**
 * GET /cars/:id
 */
router.get('/:id', carController.getCarById);

/**
 * POST /cars
 */
router.post('/', carController.createCar);

/**
 * PUT /cars/:id
 */
router.put('/:id', carController.updateCar);

/**
 * DELETE /cars/:id
 */
router.delete('/:id', carController.deleteCar);

export default router;
