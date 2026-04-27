const express = require('express');
const path = require('path');
const { readJsonFile, writeJsonFile } = require('../utils/fileHelpers');

const router = express.Router();

const usersFile = path.join(__dirname, '..', 'data', 'users.json');

router.post('/register', (req, res) => {
  const { name, email, password } = req.body;
  const users = readJsonFile(usersFile, []);

  const normalizedEmail = String(email || '').trim().toLowerCase();
  const normalizedName = String(name || '').trim();
  const normalizedPassword = String(password || '').trim();

  if (!normalizedName || !normalizedEmail || !normalizedPassword) {
    return res.status(400).json({ message: 'Name, email, and password are required.' });
  }

  const alreadyExists = users.some(
    (user) => String(user.email || '').trim().toLowerCase() === normalizedEmail,
  );

  if (alreadyExists) {
    return res.status(400).json({ message: 'An account with that email already exists.' });
  }

  const newUser = {
    id: Date.now(),
    name: normalizedName,
    email: normalizedEmail,
    password: normalizedPassword,
  };

  users.push(newUser);
  writeJsonFile(usersFile, users);

  return res.status(201).json({
    message: 'Registered successfully.',
    user: {
      id: newUser.id,
      name: newUser.name,
      email: newUser.email,
    },
  });
});

router.post('/login', (req, res) => {
  const { email, password } = req.body;
  const users = readJsonFile(usersFile, []);

  const normalizedEmail = String(email || '').trim().toLowerCase();
  const normalizedPassword = String(password || '').trim();

  if (!normalizedEmail || !normalizedPassword) {
    return res.status(400).json({ message: 'Email and password are required.' });
  }

  const matchedUser = users.find(
    (user) =>
      String(user.email || '').trim().toLowerCase() === normalizedEmail &&
      String(user.password || '').trim() === normalizedPassword,
  );

  if (!matchedUser) {
    return res.status(401).json({ message: 'Invalid email or password.' });
  }

  return res.json({
    message: 'Login successful.',
    user: {
      id: matchedUser.id,
      name: matchedUser.name,
      email: matchedUser.email,
    },
  });
});

module.exports = router;
