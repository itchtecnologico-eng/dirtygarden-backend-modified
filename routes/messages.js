const express = require('express');
const router = express.Router();
const data = require('./_data');

router.get('/', (req, res) => {
  const { contractId } = req.query;
  let list = data.messages;
  if (contractId) list = list.filter(m => m.contractId == Number(contractId));
  res.json(list);
});

router.post('/', (req, res) => {
  const body = req.body;
  const id = data.messages.length ? Math.max(...data.messages.map(m=>m.id))+1 : 1;
  const msg = Object.assign({ id, createdAt: Date.now(), read: false }, body);
  data.messages.push(msg);
  res.json(msg);
});

router.post('/read', (req, res) => {
  const { contractId, userId } = req.body;
  data.messages.forEach(m => { if (m.contractId == Number(contractId) && m.userId != Number(userId)) m.read = true; });
  res.json({ ok: true });
});

router.get('/unreadCount', (req, res) => {
  const { userId } = req.query;
  const count = data.messages.filter(m => !m.read && m.userId != Number(userId)).length;
  res.json({ count });
});

module.exports = router;