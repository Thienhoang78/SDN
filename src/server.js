import express from 'express';
import connectToDatabase from './config/db.js';
import { env } from './config/environment.js';
import { configureHandlebars } from './config/handlebars.js';

import carRoutes from './routes/cars.routes.js';
import bookingRoutes from './routes/bookings.routes.js';
import userRoutes from './routes/users.routes.js';
import ownerRoutes from './routes/owner.routes.js';
import adminRoutes from './routes/admin.routes.js';
import viewRoutes from './routes/views.routes.js';

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Cấu hình Handlebars
configureHandlebars(app);

// Static files
app.use(express.static('public'));

connectToDatabase();

// View routes (phải đặt trước API routes)
app.use('/', viewRoutes);

// API routes
app.use('/api/cars', carRoutes);
app.use('/api/bookings', bookingRoutes);
app.use('/api/users', userRoutes);
app.use('/api/owner', ownerRoutes);
app.use('/api/admin', adminRoutes);

app.listen(env.APP_PORT, () => {
  console.log(`Server running on port http://${env.APP_HOST}:${env.APP_PORT}`)
})
