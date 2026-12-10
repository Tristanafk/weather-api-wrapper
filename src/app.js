const express = require('express');
const weatherRoutes = require('./routes/weatherRoutes');
const rateLimiter = require('./middleware/rateLimiter');

const app = express();

// Pasang Rate Limiter sebagai layer pertama
app.use(rateLimiter);

app.use(express.json());

// Endpoint Utama
app.get('/', (req, res) => {
  res.status(200).json({ message: 'Weather API is running' });
});

app.use('/weather', weatherRoutes);

module.exports = app;