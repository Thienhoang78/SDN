import Car from '../models/Car.js';
import Booking from '../models/Booking.js';

export const getAllCars = async () => {
  return await Car.find().lean();
};

export const getCarById = async (id) => {
  const car = await Car.findById(id).lean();
  if (!car) {
    throw new Error('Car not found');
  }
  return car;
};

export const getAvailableCars = async (startDate, endDate) => {
  const bookedCars = await Booking.find({
    startDate: { $lte: new Date(endDate) },
    endDate: { $gte: new Date(startDate) }
  }).distinct('car');

  const availableCars = await Car.find({
    _id: { $nin: bookedCars },
    status: 'available'
  }).lean();

  return availableCars;
};

export const createCar = async (data) => {
  if (!data.name || !data.brand || data.pricePerDay === undefined) {
    throw new Error('Missing required fields: name, brand, pricePerDay');
  }

  const car = await Car.create(data);
  return car;
};

export const updateCar = async (id, data) => {
  const car = await Car.findByIdAndUpdate(id, data, { new: true });
  if (!car) {
    throw new Error('Car not found');
  }
  return car;
};

export const deleteCar = async (id) => {
  const car = await Car.findByIdAndDelete(id);
  if (!car) {
    throw new Error('Car not found');
  }
  return car;
};
