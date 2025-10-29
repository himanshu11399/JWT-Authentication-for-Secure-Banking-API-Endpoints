const express = require('express');

let balance = 1000; // initial balance

module.exports = (verifyToken) => {
  const router = express.Router();

  // Get Balance
  router.get('/balance', verifyToken, (req, res) => {
    res.json({ balance });
  });

  // Deposit Money
  router.post('/deposit', verifyToken, (req, res) => {
    const { amount } = req.body;
    if (amount <= 0) return res.status(400).json({ error: 'Invalid deposit amount' });
    balance += amount;
    res.json({ message: 'Deposit successful', newBalance: balance });
  });

  // Withdraw Money
  router.post('/withdraw', verifyToken, (req, res) => {
    const { amount } = req.body;
    if (amount <= 0) return res.status(400).json({ error: 'Invalid withdrawal amount' });
    if (amount > balance) return res.status(400).json({ error: 'Insufficient balance' });
    balance -= amount;
    res.json({ message: 'Withdrawal successful', newBalance: balance });
  });

  return router;
};