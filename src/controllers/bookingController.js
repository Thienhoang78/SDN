import * as bookingService from '../services/bookingService.js';

export const getAllBookings = async (req, res) => {
  try {
    const bookings = await bookingService.getAllBookings();
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getBookingById = async (req, res) => {
  try {
    const booking = await bookingService.getBookingById(req.params.id);
    res.json(booking);
  } catch (err) {
    res.status(404).json({ message: err.message });
  }
};

export const createBooking = async (req, res) => {
  try {
    const booking = await bookingService.createBooking(req.body);
    res.status(201).json({
      message: 'Booking created successfully',
      booking
    });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

export const updateBooking = async (req, res) => {
  try {
    const booking = await bookingService.updateBooking(req.params.id, req.body);
    res.json({
      message: 'Booking updated successfully',
      booking
    });
  } catch (err) {
    res.status(404).json({ message: err.message });
  }
};

export const deleteBooking = async (req, res) => {
  try {
    await bookingService.deleteBooking(req.params.id);
    res.json({ message: 'Booking deleted successfully' });
  } catch (err) {
    res.status(404).json({ message: err.message });
  }
};

export const getBookingsByUserId = async (req, res) => {
  try {
    const bookings = await bookingService.getBookingsByUserId(req.params.id);
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// View rendering functions
export const renderList = async (req, res) => {
  try {
    const bookings = await bookingService.getAllBookings();
    res.render('bookings/list', { title: 'Danh sách Đặt xe', bookings });
  } catch (err) {
    res.render('bookings/list', { title: 'Danh sách Đặt xe', bookings: [], error: err.message });
  }
};

export const renderCreate = (req, res) => {
  const { carId, startDate, endDate } = req.query;
  res.render('bookings/create', { 
    title: 'Đặt xe mới', 
    carId: carId || '',
    startDate: startDate || '',
    endDate: endDate || ''
  });
};

export const handleCreate = async (req, res) => {
  try {
    await bookingService.createBooking(req.body);
    res.redirect('/bookings?success=Đặt xe đã được tạo thành công');
  } catch (err) {
    res.render('bookings/create', { 
      title: 'Đặt xe mới', 
      error: err.message,
      carId: req.body.car || '',
      startDate: req.body.startDate || '',
      endDate: req.body.endDate || ''
    });
  }
};

export const renderDetail = async (req, res) => {
  try {
    const booking = await bookingService.getBookingById(req.params.id);
    res.render('bookings/detail', { title: 'Chi tiết Đặt xe', booking });
  } catch (err) {
    res.redirect('/bookings?error=' + encodeURIComponent(err.message));
  }
};

export const renderEdit = async (req, res) => {
  try {
    const booking = await bookingService.getBookingById(req.params.id);
    res.render('bookings/edit', { title: 'Chỉnh sửa Đặt xe', booking });
  } catch (err) {
    res.redirect('/bookings?error=' + encodeURIComponent(err.message));
  }
};

export const handleUpdate = async (req, res) => {
  try {
    await bookingService.updateBooking(req.params.id, req.body);
    res.redirect('/bookings/' + req.params.id + '?success=Đặt xe đã được cập nhật thành công');
  } catch (err) {
    res.redirect('/bookings/' + req.params.id + '/edit?error=' + encodeURIComponent(err.message));
  }
};

export const handleDelete = async (req, res) => {
  try {
    await bookingService.deleteBooking(req.params.id);
    res.redirect('/bookings?success=Đặt xe đã được xóa thành công');
  } catch (err) {
    res.redirect('/bookings?error=' + encodeURIComponent(err.message));
  }
};

export const renderUserBookings = async (req, res) => {
  try {
    const bookings = await bookingService.getBookingsByUserId(req.params.id);
    res.render('bookings/list', { 
      title: 'Đặt xe của người dùng', 
      bookings 
    });
  } catch (err) {
    res.render('bookings/list', { 
      title: 'Đặt xe của người dùng', 
      bookings: [], 
      error: err.message 
    });
  }
};
