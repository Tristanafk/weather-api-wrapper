const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const weatherRoutes = require('./routes/weatherRoutes');
const rateLimiter = require('./middleware/rateLimiter');

const app = express();

// 1. Percayai reverse proxy pertama di cloud PaaS
app.set('trust proxy', 1);

// 2. Pasang HTTP Security Headers
app.use(helmet());

// 3. Konfigurasi CORS (Izinkan akses publik hanya untuk method GET)
app.use(cors({
  origin: '*',
  methods: ['GET']
}));

app.use(express.json());

// 4. Pasang Rate Limiter secara global
app.use(rateLimiter);

app.get('/', (req, res) => {
  res.status(200).json({
    message: "Weather API is running"
  });
});

app.use('/weather', weatherRoutes);

module.exports = app;