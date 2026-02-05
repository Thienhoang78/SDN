import Booking from '../models/Booking.js';
import Car from '../models/Car.js';
import Contract from '../models/Contract.js';
import calculateRentalCost from '../utils/pricing.js';
import isOver from '../utils/availability.js';
import validateBooking from '../utils/bookingValidator.js';
import { createContract } from './contractService.js';

export const getAllBookings = async () => {
  return await Booking.find().populate('user').populate('car').lean();
};

export const getBookingById = async (id) => {
  const booking = await Booking.findById(id)
    .populate('user')
    .populate('car')
    .lean();
  if (!booking) {
    throw new Error('Booking not found');
  }
  return booking;
};

export const getBookingsByUserId = async (userId) => {
  return await Booking.find({ user: userId })
    .populate('car')
    .lean();
};

export const getBookingsByOwnerId = async (ownerId) => {
  const cars = await Car.find({ owner: ownerId }).lean();
  const carIds = cars.map((car) => car._id);

  return await Booking.find({
    car: { $in: carIds }
  })
    .populate('user')
    .populate('car')
    .lean();
};

export const createBooking = async (data) => {
  validateBooking(data);
  
  const car = await Car.findById(data.car);
  if (!car) {
    throw new Error('Car không tồn tại');
  }

  // Lấy các booking đã có của xe
  const existingBookings = await Booking.find({ car: data.car });

  // Check trùng lịch
  if (isOver(data.startDate, data.endDate, existingBookings)) {
    throw new Error('Xe đã được đặt trong khoảng thời gian này');
  }

  const { days, total } = calculateRentalCost(
    data.startDate,
    data.endDate,
    car.pricePerDay
  );

  const booking = new Booking({
    ...data,
    totalPrice: total
  });

  const savedBooking = await booking.save();

  // Tạo contract nếu status là confirmed
  if (data.status === 'confirmed' || data.status === 'CONFIRMED') {
    try {
      await createContract(savedBooking._id);
    } catch (err) {
      // Nếu tạo contract thất bại, vẫn trả về booking
      console.error('Error creating contract:', err.message);
    }
  }

  return savedBooking;
};

export const updateBooking = async (id, data) => {
  const booking = await Booking.findByIdAndUpdate(id, data, { new: true });
  if (!booking) {
    throw new Error('Booking not found');
  }

  // Nếu update sang confirmed → tạo contract
  if (data.status === 'confirmed' || data.status === 'CONFIRMED') {
    try {
      await createContract(booking._id);
    } catch (err) {
      // Contract có thể đã tồn tại, không cần throw error
      console.error('Error creating contract:', err.message);
    }
  }

  return booking;
};

export const deleteBooking = async (id) => {
  const booking = await Booking.findByIdAndDelete(id);
  if (!booking) {
    throw new Error('Booking not found');
  }

  // Xóa contract liên quan
  await Contract.deleteMany({ booking: id });

  return booking;
};

export const getBookingSummary = async () => {
  const total = await Booking.countDocuments();

  const byStatus = await Booking.aggregate([
    {
      $group: {
        _id: '$status',
        count: { $sum: 1 }
      }
    }
  ]);

  return {
    totalBookings: total,
    bookingsByStatus: byStatus
  };
};
