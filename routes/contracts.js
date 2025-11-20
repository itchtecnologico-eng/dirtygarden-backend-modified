const express = require('express');
const router = express.Router();
const data = require('./_data');

router.get('/', (req, res) => {
  const { clientId, workerId } = req.query;
  let list = data.contracts;
  if (clientId) list = list.filter(c => c.clientId == Number(clientId));
  if (workerId) list = list.filter(c => c.workerId == Number(workerId));
  res.json(list);
});

router.post('/', (req, res) => {
  const body = req.body;
  const id = data.contracts.length ? Math.max(...data.contracts.map(c=>c.id))+1 : 1;
  const contract = Object.assign({ id, createdAt: Date.now(), status: 'PENDING' }, body);
  data.contracts.push(contract);
  res.json(contract);
});

router.put('/:id', (req, res) => {
  const id = Number(req.params.id);
  const idx = data.contracts.findIndex(c => c.id === id);
  if (idx === -1) return res.status(404).json({ error: 'not found' });
  data.contracts[idx] = Object.assign(data.contracts[idx], req.body);
  res.json(data.contracts[idx]);
});

module.exports = router;