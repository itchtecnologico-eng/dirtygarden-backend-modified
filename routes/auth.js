const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

const SECRET = process.env.JWT_SECRET || 'dev_secret';

// simple in-memory users: id, fullName, email, passwordHash, role
const users = require('./_data').users;

function generateToken(user) {
  const payload = { id: user.id, email: user.email, role: user.role };
  return jwt.sign(payload, SECRET, { expiresIn: '7d' });
}

router.post('/register', async (req, res) => {
  const { fullName, email, password, role } = req.body;
  if (!email || !password) return res.status(400).json({ error: 'email and password required' });
  if (users.find(u => u.email === email)) return res.status(400).json({ error: 'email already exists' });
  const hash = await bcrypt.hash(password, 10);
  const id = users.length ? Math.max(...users.map(u => u.id)) + 1 : 1;
  const user = { id, fullName: fullName||'', email, passwordHash: hash, role: role || 'CLIENT', hourlyRate: null, location: null, bio: '', profilePhoto: null, skills: [], portfolio: [], unavailableDates: [], createdAt: Date.now() };
  users.push(user);
  const token = generateToken(user);
  res.json({ token, user: { id: user.id, fullName: user.fullName, email: user.email, role: user.role } });
});

router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  const user = users.find(u => u.email === email);
  if (!user) return res.status(401).json({ error: 'invalid credentials' });
  const ok = await bcrypt.compare(password, user.passwordHash);
  if (!ok) return res.status(401).json({ error: 'invalid credentials' });
  const token = generateToken(user);
  res.json({ token, user: { id: user.id, fullName: user.fullName, email: user.email, role: user.role } });
});

module.exports = router;