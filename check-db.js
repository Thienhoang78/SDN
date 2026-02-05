import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './src/models/User.js';
import Car from './src/models/Car.js';
import Booking from './src/models/Booking.js';

dotenv.config();

async function checkCounts() {
  try {
    await mongoose.connect(process.env.URI, { dbName: process.env.DB_NAME });
    console.log('Connected to MongoDB');

    const users = await User.countDocuments();
    const cars = await Car.countDocuments();
    const bookings = await Booking.countDocuments();

    console.log(`Users: ${users}`);
    console.log(`Cars: ${cars}`);
    console.log(`Bookings: ${bookings}`);

    await mongoose.disconnect();
  } catch (err) {
    console.error('Error checking DB:', err.message);
    process.exit(1);
  }
}

checkCounts();
