const express = require('express');
const bodyParser = require('body-parser');
const jwt = require('jsonwebtoken');

const app = express();
app.use(bodyParser.json());

// Import Middleware
const verifyToken = require('./middlewares/auth');

// Import Routes
const bankingRoutes = require('./routes/banking');

// Use Routes
app.use('/api', bankingRoutes(verifyToken));

// Login Route (Public)
const USER = { username: 'admin', password: 'password' };
const SECRET_KEY = 'myjwtsecret';

app.post('/login', (req, res) => {
  const { username, password } = req.body;

  if (username === USER.username && password === USER.password) {
    const token = jwt.sign({ username }, SECRET_KEY, { expiresIn: '1h' });
    res.json({ message: 'Login successful', token });
  } else {
    res.status(401).json({ error: 'Invalid credentials' });
  }
});

// Start Server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});