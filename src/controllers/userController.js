import * as userService from '../services/userService.js';

export const getAllUsers = async (req, res) => {
  try {
    const users = await userService.getAllUsers();
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getUserById = async (req, res) => {
  try {
    const user = await userService.getUserById(req.params.id);
    res.json(user);
  } catch (err) {
    res.status(404).json({ message: err.message });
  }
};

export const createUser = async (req, res) => {
  try {
    const user = await userService.createUser(req.body);
    res.status(201).json(user);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

export const updateUser = async (req, res) => {
  try {
    const user = await userService.updateUser(req.params.id, req.body);
    res.json(user);
  } catch (err) {
    res.status(404).json({ message: err.message });
  }
};

export const deleteUser = async (req, res) => {
  try {
    await userService.deleteUser(req.params.id);
    res.json({ message: 'User deleted successfully' });
  } catch (err) {
    res.status(404).json({ message: err.message });
  }
};

// View rendering functions
export const renderList = async (req, res) => {
  try {
    const users = await userService.getAllUsers();
    res.render('users/list', { title: 'Danh sách Người dùng', users });
  } catch (err) {
    res.render('users/list', { title: 'Danh sách Người dùng', users: [], error: err.message });
  }
};

export const renderCreate = (req, res) => {
  res.render('users/create', { title: 'Thêm người dùng mới' });
};

export const handleCreate = async (req, res) => {
  try {
    await userService.createUser(req.body);
    res.redirect('/users?success=Người dùng đã được thêm thành công');
  } catch (err) {
    res.render('users/create', { title: 'Thêm người dùng mới', error: err.message });
  }
};

export const renderDetail = async (req, res) => {
  try {
    const user = await userService.getUserById(req.params.id);
    res.render('users/detail', { title: 'Chi tiết Người dùng', user });
  } catch (err) {
    res.redirect('/users?error=' + encodeURIComponent(err.message));
  }
};

export const renderEdit = async (req, res) => {
  try {
    const user = await userService.getUserById(req.params.id);
    res.render('users/edit', { title: 'Chỉnh sửa Người dùng', user });
  } catch (err) {
    res.redirect('/users?error=' + encodeURIComponent(err.message));
  }
};

export const handleUpdate = async (req, res) => {
  try {
    await userService.updateUser(req.params.id, req.body);
    res.redirect('/users/' + req.params.id + '?success=Người dùng đã được cập nhật thành công');
  } catch (err) {
    res.redirect('/users/' + req.params.id + '/edit?error=' + encodeURIComponent(err.message));
  }
};

export const handleDelete = async (req, res) => {
  try {
    await userService.deleteUser(req.params.id);
    res.redirect('/users?success=Người dùng đã được xóa thành công');
  } catch (err) {
    res.redirect('/users?error=' + encodeURIComponent(err.message));
  }
};
