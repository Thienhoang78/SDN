import express from 'express';
import * as carController from '../controllers/carController.js';
import * as bookingController from '../controllers/bookingController.js';
import * as userController from '../controllers/userController.js';
import * as adminController from '../controllers/adminController.js';
import * as ownerController from '../controllers/ownerController.js';

const router = express.Router();

// Home
router.get('/', (req, res) => {
  res.render('home', { title: 'Trang chủ' });
});

// Cars routes
router.get('/cars', carController.renderList);
router.get('/cars/create', carController.renderCreate);
router.post('/cars/create', carController.handleCreate);
router.get('/cars/available', carController.renderAvailable);
router.get('/cars/:id', carController.renderDetail);
router.get('/cars/:id/edit', carController.renderEdit);
router.post('/cars/:id/edit', carController.handleUpdate);
router.post('/cars/:id/delete', carController.handleDelete);

// Bookings routes
router.get('/bookings', bookingController.renderList);
router.get('/bookings/create', bookingController.renderCreate);
router.post('/bookings/create', bookingController.handleCreate);
router.get('/bookings/:id', bookingController.renderDetail);
router.get('/bookings/:id/edit', bookingController.renderEdit);
router.post('/bookings/:id/edit', bookingController.handleUpdate);
router.post('/bookings/:id/delete', bookingController.handleDelete);

// Users routes
router.get('/users', userController.renderList);
router.get('/users/create', userController.renderCreate);
router.post('/users/create', userController.handleCreate);
router.get('/users/:id', userController.renderDetail);
router.get('/users/:id/edit', userController.renderEdit);
router.post('/users/:id/edit', userController.handleUpdate);
router.post('/users/:id/delete', userController.handleDelete);
router.get('/users/:id/bookings', bookingController.renderUserBookings);

// Admin routes
router.get('/admin/dashboard', adminController.renderDashboard);

// Owner routes
router.get('/owner/bookings', ownerController.renderBookings);

export default router;
