const express = require('express');
const app = express();

// Handle wrong methods on /hello
app.all('/hello', (req, res, next) => {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }
  next();
});

// Main endpoint
app.get('/hello', (req, res) => {
  res.json({ message: 'Hello World' });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Not found' });
});

// Start server
app.listen(3000, () => {
  console.log('Server running on port 3000');
});