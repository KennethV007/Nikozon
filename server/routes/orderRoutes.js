const express = require('express');
const path = require('path');
const { readJsonFile, writeJsonFile } = require('../utils/fileHelpers');

const router = express.Router();

const ordersFile = path.join(__dirname, '..', 'data', 'orders.json');

router.post('/', (req, res) => {
  const { user, items, total } = req.body;
  const orders = readJsonFile(ordersFile, []);

  const userId = user && user.id;
  const userName = user && String(user.name || '').trim();
  const userEmail = user && String(user.email || '').trim().toLowerCase();

  if (!userId || !userName || !userEmail) {
    return res.status(400).json({ message: 'User information is required.' });
  }

  if (!Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ message: 'Order items are required.' });
  }

  const normalizedItems = items.map((item) => ({
    id: item.id,
    name: String(item.name || '').trim(),
    price: Number(item.price) || 0,
    quantity: Number(item.quantity) || 0,
  }));

  const hasInvalidItem = normalizedItems.some(
    (item) => !item.id || !item.name || item.price <= 0 || item.quantity <= 0,
  );

  if (hasInvalidItem) {
    return res.status(400).json({ message: 'Order items are invalid.' });
  }

  const normalizedTotal = Number(total);
  const calculatedTotal = normalizedItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  const newOrder = {
    id: Date.now(),
    user: {
      id: userId,
      name: userName,
      email: userEmail,
    },
    items: normalizedItems,
    total: Number.isFinite(normalizedTotal) && normalizedTotal > 0 ? normalizedTotal : calculatedTotal,
    createdAt: new Date().toISOString(),
  };

  orders.push(newOrder);
  writeJsonFile(ordersFile, orders);

  return res.status(201).json({
    message: 'Order saved successfully.',
    order: newOrder,
  });
});

module.exports = router;
