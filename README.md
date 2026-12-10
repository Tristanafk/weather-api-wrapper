# Weather API Wrapper Service

Penyedia layanan API Wrapper cuaca berbasis Node.js dan Express.js yang terintegrasi dengan Visual Crossing Weather API, dilengkapi sistem in-memory caching Redis, rate limiting, dan validasi input.

## Fitur Utama
- **Weather Data Wrapping:** Mengambil data cuaca aktual dan mentransformasi format respon menjadi ringkas.
- **In-Memory Caching (Redis):** Mengoptimalkan performa response dan menghemat kuota panggil API luar dengan TTL 12 jam.
- **Cache Status Header:** Menyediakan custom HTTP Header X-Cache ('HIT' / 'MISS') untuk transparansi caching.
- **Security & Rate Limiting:** Pembatasan frekuensi request hingga 100 request per 15 menit per IP.
- **Defensive Input Validation:** Mencegah panggilan API luar dari input nama kota yang tidak valid.
- **Comprehensive Error Handling:** Penanganan error terstruktur sesuai status code HTTP standar.

## Tech Stack
- **Runtime:** Node.js
- **Framework:** Express.js
- **HTTP Client:** Axios
- **In-Memory Store:** Redis (via Docker)
- **Rate Limiter:** express-rate-limit
- **Config Management:** dotenv

## Prasyarat Sistem
- Node.js (v18+)
- Docker Desktop (untuk menjalankan Redis)
- Git

## Panduan Instalasi Lokal

### Clone Repositori
```bash
git clone https://github.com/USERNAME_KAMU/weather-api-wrapper.git
cd weather-api-wrapper
```

### 1. Install Dependencies
```bash
npm install
```

### 2. Jalankan Redis Container
```bash
docker run -d --name redis-weather -p 6379:6379 redis:alpine
```

### 3. Konfigurasi Environment Variables
Buat file `.env` di root folder dan sesuaikan kuncinya berdasarkan `.env.example`:
```env
PORT=3000
WEATHER_API_KEY=your_visual_crossing_api_key_here
REDIS_URL=redis://localhost:6379
CACHE_TTL=43200
```

### 4. Jalankan Application Server
```bash
npm start
```

## Live Deployment
- **Base URL:** https://weather-api-wrapper-nu.vercel.app
- **Health Check:** https://weather-api-wrapper-nu.vercel.app/health
- **Sample Weather Endpoint:** https://weather-api-wrapper-nu.vercel.app/weather/Jakarta

## Dokumentasi Endpoint API

### 1. Health Check
- **URL:** `GET /`
- **Response 200 OK:**
```json
{
  "message": "Weather API is running"
}
```

### 2. Get Weather by City
- **URL:** `GET /weather/:city`
- **Example:** `GET /weather/Jakarta`
- **Headers Response:** `X-Cache: HIT / X-Cache: MISS`
- **Response 200 OK:**
```json
{
  "city": "Jakarta",
  "temperature": 30.2,
  "condition": "Partly Cloudy",
  "humidity": 74.5,
  "windSpeed": 11.2
}
```
- **Error Response 400 Bad Request:**
```json
{
  "error": true,
  "message": "Format nama kota tidak valid..."
}
```
- **Error Response 404 Not Found:**
```json
{
  "error": true,
  "message": "Kota 'xyz' tidak ditemukan"
}
```