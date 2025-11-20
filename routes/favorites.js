const express = require('express');
const router = express.Router();
const data = require('./_data');

router.get('/', (req, res) => {
  const { userId } = req.query;
  const favs = data.favorites.filter(f => f.userId == Number(userId)).map(f=>f.workerId);
  res.json(favs);
});

router.post('/toggle', (req, res) => {
  const { userId, workerId } = req.body;
  const idx = data.favorites.findIndex(f => f.userId==Number(userId) && f.workerId==Number(workerId));
  if (idx === -1) {
    data.favorites.push({ userId: Number(userId), workerId: Number(workerId) });
    return res.json({ added: true });
  } else {
    data.favorites.splice(idx,1);
    return res.json({ added: false });
  }
});

module.exports = router;