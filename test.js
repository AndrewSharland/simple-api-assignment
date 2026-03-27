const request = require('supertest');
const express = require('express');

const app = express();

// same logic as your app
app.get('/hello', (req, res) => {
  res.json({ message: 'Hello World' });
});

app.use((req, res) => {
  res.status(404).json({ error: 'Not found' });
});

test('GET /hello returns Hello World', async () => {
  const res = await request(app).get('/hello');
  expect(res.body.message).toBe('Hello World');
});