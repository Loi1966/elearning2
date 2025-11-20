// controllers/authController.js
const jwt = require('jsonwebtoken');
const { JWT_SECRET } = require('../config/env');
const { users } = require('../data/db');

const register = (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) {
    return res.sendResponse(false, null, 'Username and password required', 400);
  }
  if (users.find(u => u.username === username)) {
    return res.sendResponse(false, null, 'User already exists', 400);
  }
  users.push({ username, password }); // DEMO: plaintext
  res.sendResponse(true, null, 'Registered successfully');
};

const login = (req, res) => {
  const { username, password } = req.body;
  const user = users.find(u => u.username === username && u.password === password);
  if (!user) {
    return res.sendResponse(false, null, 'Invalid credentials', 401);
  }
  const token = jwt.sign({ username }, JWT_SECRET, { expiresIn: '1h' });
  res.sendResponse(true, { token }, 'Login successful');
};

const logout = (req, res) => {
  res.sendResponse(true, null, 'Logout successful (remove token on client)');
};

module.exports = { register, login, logout };