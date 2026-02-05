import * as carService from '../services/carService.js';

export const getAllCars = async (req, res) => {
  try {
    const cars = await carService.getAllCars();
    res.json(cars);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getCarById = async (req, res) => {
  try {
    const car = await carService.getCarById(req.params.id);
    res.json(car);
  } catch (err) {
    res.status(404).json({ message: err.message });
  }
};

export const getAvailableCars = async (req, res) => {
  try {
    const { startDate, endDate } = req.query;
    if (!startDate || !endDate) {
      return res.status(400).json({ message: 'startDate and endDate are required' });
    }
    const cars = await carService.getAvailableCars(startDate, endDate);
    res.json(cars);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const createCar = async (req, res) => {
  try {
    const car = await carService.createCar(req.body);
    res.status(201).json({
      message: 'Car created successfully',
      car
    });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

export const updateCar = async (req, res) => {
  try {
    const car = await carService.updateCar(req.params.id, req.body);
    res.json({
      message: 'Car updated successfully',
      car
    });
  } catch (err) {
    res.status(404).json({ message: err.message });
  }
};

export const deleteCar = async (req, res) => {
  try {
    await carService.deleteCar(req.params.id);
    res.json({ message: 'Car deleted successfully' });
  } catch (err) {
    res.status(404).json({ message: err.message });
  }
};

// View rendering functions
export const renderList = async (req, res) => {
  try {
    const cars = await carService.getAllCars();
    res.render('cars/list', { title: 'Danh sách Xe', cars });
  } catch (err) {
    res.render('cars/list', { title: 'Danh sách Xe', cars: [], error: err.message });
  }
};

export const renderCreate = (req, res) => {
  res.render('cars/create', { title: 'Thêm xe mới' });
};

export const handleCreate = async (req, res) => {
  try {
    await carService.createCar(req.body);
    res.redirect('/cars?success=Xe đã được thêm thành công');
  } catch (err) {
    res.render('cars/create', { title: 'Thêm xe mới', error: err.message });
  }
};

export const renderAvailable = async (req, res) => {
  try {
    const { startDate, endDate } = req.query;
    if (!startDate || !endDate) {
      return res.render('cars/available', { 
        title: 'Tìm xe có sẵn', 
        cars: [],
        startDate: '',
        endDate: ''
      });
    }
    const cars = await carService.getAvailableCars(startDate, endDate);
    res.render('cars/available', { 
      title: 'Tìm xe có sẵn', 
      cars, 
      startDate, 
      endDate 
    });
  } catch (err) {
    res.render('cars/available', { 
      title: 'Tìm xe có sẵn', 
      cars: [], 
      error: err.message 
    });
  }
};

export const renderDetail = async (req, res) => {
  try {
    const car = await carService.getCarById(req.params.id);
    res.render('cars/detail', { title: 'Chi tiết Xe', car });
  } catch (err) {
    res.redirect('/cars?error=' + encodeURIComponent(err.message));
  }
};

export const renderEdit = async (req, res) => {
  try {
    const car = await carService.getCarById(req.params.id);
    res.render('cars/edit', { title: 'Chỉnh sửa Xe', car });
  } catch (err) {
    res.redirect('/cars?error=' + encodeURIComponent(err.message));
  }
};

export const handleUpdate = async (req, res) => {
  try {
    await carService.updateCar(req.params.id, req.body);
    res.redirect('/cars/' + req.params.id + '?success=Xe đã được cập nhật thành công');
  } catch (err) {
    res.redirect('/cars/' + req.params.id + '/edit?error=' + encodeURIComponent(err.message));
  }
};

export const handleDelete = async (req, res) => {
  try {
    await carService.deleteCar(req.params.id);
    res.redirect('/cars?success=Xe đã được xóa thành công');
  } catch (err) {
    res.redirect('/cars?error=' + encodeURIComponent(err.message));
  }
};