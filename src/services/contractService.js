import Contract from '../models/Contract.js';
import Booking from '../models/Booking.js';

export const createContract = async (bookingId) => {
  const booking = await Booking.findById(bookingId);
  if (!booking) {
    throw new Error('Booking not found');
  }

  const existingContract = await Contract.findOne({ booking: bookingId });
  if (existingContract) {
    throw new Error('Contract already exists for this booking');
  }

  const contract = await Contract.create({
    booking: bookingId,
    signedDate: new Date(),
    status: 'active'
  });

  return contract;
};

export const getContractByBookingId = async (bookingId) => {
  const contract = await Contract.findOne({ booking: bookingId })
    .populate('booking');
  if (!contract) {
    throw new Error('Contract not found');
  }
  return contract;
};

export const deleteContractByBookingId = async (bookingId) => {
  const result = await Contract.deleteMany({ booking: bookingId });
  return result;
};
