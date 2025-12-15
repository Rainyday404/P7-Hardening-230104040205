const express = require('express');
// 1. Import Library Security & Config (Sesuai Screenshot)
const helmet = require('helmet');
const cors = require('cors');
const rateLimit = require('express-rate-limit');
require('dotenv').config(); // Memuat konfigurasi .env
const morgan = require('morgan'); // Library Logging

const app = express();
const PORT = 3000;

// 2. Pasang Middleware Security (Sesuai Screenshot)

// Mengamankan HTTP Headers
app.use(helmet());

// Mengizinkan akses dari domain tertentu (CORS)
app.use(cors({ origin: 'http://localhost:5173' }));

// Membatasi jumlah request (Rate Limiting)
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 menit
    max: process.env.RATE_LIMIT || 100, // Maksimal request per IP
    message: {
        status: "fail",
        message: "Terlalu banyak permintaan dari IP ini, silakan coba lagi nanti."
    }
});
app.use(limiter);

// 3. Pasang Middleware Logging
app.use(morgan('combined')); // Mencatat setiap request ke terminal

// Middleware untuk parsing body JSON (Kode Asli)
app.use(express.json());

// --- IMPLEMENTASI ROUTES & CONTROLLER (KODE ASLI) ---

// Import Routes dan Controller
const membersRoutes = require('./routes/members.routes');
const membersController = require('./controllers/members.controller'); 

// Endpoint Health Check (Tambahan Modul P7 - SUDAH DIPERBARUI)
app.get('/api/health', (req, res) => {
    res.status(200).json({
        status: "ok",
        // Jika null/undefined, ganti jadi string 'development'
        environment: process.env.NODE_ENV || 'development', 
        timestamp: new Date().toISOString()
    });
});

// Endpoint /api/info (Wajib ada - Kode Asli)
app.get('/api/info', membersController.getInfo);

// Gunakan Routes Anggota dengan base path /api/members (Kode Asli)
app.use('/api/members', membersRoutes); 

// --- BAGIAN BARU: Middleware 404 (Penangkap Route Tidak Ditemukan) ---
// Middleware ini berjalan jika request tidak cocok dengan route di atas
app.use((req, res, next) => {
    const error = new Error("Resource not found");
    error.status = 404;
    next(error); // Melempar error ke middleware errorHandler di bawah
});

// --- ERROR HANDLING (Tambahan Modul P7) ---
// Middleware Error Handler (Letakkan setelah semua routes)
const errorHandler = require('./middlewares/errorHandler');
app.use(errorHandler);

// Menjalankan server (Kode Asli)
app.listen(PORT, () => {
    console.log(`Server berjalan di http://localhost:${PORT}`);
    console.log(`Endpoint Info: http://localhost:${PORT}/api/info`);
});