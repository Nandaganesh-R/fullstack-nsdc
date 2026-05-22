const jwt = require('jsonwebtoken');
require('dotenv').config();

//generate JWT token
const generateToken = (paylord) => {
    return jwt.sign(paylord, process.env.JWT_SECRET, { expiresIn: '1d' });
};

//verify JWT token
const verifyToken = (token) => {
    return jwt.verify(token, process.env.JWT_SECRET);
};

module.exports = { generateToken, verifyToken };