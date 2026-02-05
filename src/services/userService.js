import User from '../models/User.js';

export const getAllUsers = async () => {
  return await User.find().lean();
};

export const getUserById = async (id) => {
  const user = await User.findById(id).lean();
  if (!user) {
    throw new Error('User not found');
  }
  return user;
};

export const createUser = async (data) => {
  if (!data.name || !data.email || !data.phone) {
    throw new Error('Missing required fields: name, email, phone');
  }

  const user = await User.create(data);
  return user;
};

export const updateUser = async (id, data) => {
  const user = await User.findByIdAndUpdate(id, data, { new: true });
  if (!user) {
    throw new Error('User not found');
  }
  return user;
};

export const deleteUser = async (id) => {
  const user = await User.findByIdAndDelete(id);
  if (!user) {
    throw new Error('User not found');
  }
  return user;
};
