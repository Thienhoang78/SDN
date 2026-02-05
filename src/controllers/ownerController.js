import * as bookingService from '../services/bookingService.js';

export const getOwnerBookings = async (req, res) => {
  try {
    const ownerId = req.query.ownerId;

    if (!ownerId) {
      return res.status(400).json({ message: 'ownerId is required' });
    }

    const bookings = await bookingService.getBookingsByOwnerId(ownerId);
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// View rendering function
export const renderBookings = async (req, res) => {
  try {
    const ownerId = req.query.ownerId;

    if (!ownerId) {
      return res.render('owner/bookings', { 
        title: 'Đặt xe của tôi', 
        bookings: [], 
        ownerId: '' 
      });
    }

    const bookings = await bookingService.getBookingsByOwnerId(ownerId);
    res.render('owner/bookings', { 
      title: 'Đặt xe của tôi', 
      bookings, 
      ownerId 
    });
  } catch (err) {
    res.render('owner/bookings', { 
      title: 'Đặt xe của tôi', 
      bookings: [], 
      ownerId: req.query.ownerId || '',
      error: err.message 
    });
  }
};
