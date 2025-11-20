const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const SECRET = process.env.JWT_SECRET || 'dev_secret';
const data = require('./_data');

function authMiddleware(req, res, next){
  const h = req.headers.authorization;
  if (!h) return res.status(401).json({ error: 'missing auth' });
  const parts = h.split(' ');
  if (parts.length !== 2) return res.status(401).json({ error: 'invalid auth header' });
  const token = parts[1];
  try {
    const payload = jwt.verify(token, SECRET);
    req.user = payload;
    next();
  } catch(e){
    return res.status(401).json({ error: 'invalid token' });
  }
}

router.get('/', (req, res) => {
  // return simple list (without passwordHash)
  res.json(data.users.map(u => ({ id: u.id, fullName: u.fullName, email: u.email, role: u.role })));
});

router.get('/me', authMiddleware, (req, res) => {
  const u = data.users.find(x => x.id === req.user.id);
  if (!u) return res.status(404).json({ error: 'user not found' });
  const copy = Object.assign({}, u);
  delete copy.passwordHash;
  res.json(copy);
});

module.exports = router;