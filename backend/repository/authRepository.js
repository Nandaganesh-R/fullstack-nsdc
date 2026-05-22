const user = require('../model/userModel');

// find user by email
const findUserByEmail = async (email) => {
  return await user.findOne({ email });
};

// create new user
const createUser = async (userData) => {
  return await user.create(userData);
};

module.exports = {
  findUserByEmail,
  createUser,
};