// ====== Import library ======
const express = require('express');
const mysql = require('mysql2');
const bcrypt = require('bcryptjs');
const bodyParser = require('body-parser');
const cors = require('cors');
const jwt = require('jsonwebtoken');
require('dotenv').config();
const path = require('path');

const app = express();
app.use(cors());
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());

// Sajikan file statis (frontend) dari root proyek
app.use(express.static(path.join(__dirname, '..')));

// ====== Koneksi ke Database ======
// Baca konfigurasi dari environment (bisa diatur di server/.env atau .env di root)
const DB_HOST = process.env.DB_HOST || 'localhost';
const DB_USER = process.env.DB_USER || 'root';
const DB_PASSWORD = process.env.DB_PASSWORD || '';
const DB_NAME = process.env.DB_NAME || 'db_penyimpanan_obat';

const db = mysql.createConnection({
  host: DB_HOST,
  user: DB_USER,
  password: DB_PASSWORD,
  database: DB_NAME
});

db.connect(err => {
  if (err) {
    console.error('❌ Gagal koneksi ke MySQL:', err.message);
    throw err;
  }
  console.log(`✅ Koneksi ke MySQL berhasil! (host=${DB_HOST}, user=${DB_USER}, database=${DB_NAME})`);
});
// cors sudah dideklarasikan di atas dan sudah digunakan; baris duplikat dihapus

const JWT_SECRET = process.env.JWT_SECRET || 'secret123';

// ====== ROUTE: Register ======
app.post('/register', async (req, res) => {
  const { nama_lengkap, email, password } = req.body;

  // Cek apakah email sudah terdaftar
  db.query('SELECT * FROM users WHERE email = ?', [email], async (err, result) => {
    if (err) return res.status(500).json({ message: 'Terjadi kesalahan server' });
    if (result.length > 0) return res.status(400).json({ message: 'Email sudah terdaftar' });

    // Enkripsi password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Simpan data ke database
    db.query('INSERT INTO users (nama_lengkap, email, password) VALUES (?, ?, ?)',
      [nama_lengkap, email, hashedPassword],
      (err) => {
        if (err) return res.status(500).json({ message: 'Gagal menyimpan data' });
        res.status(200).json({ message: 'Registrasi berhasil' });
      }
    );
  });
});

// ====== ROUTE: Login ======
app.post('/login', (req, res) => {
  const { email, password } = req.body;

  db.query('SELECT * FROM users WHERE email = ?', [email], async (err, result) => {
    if (err) return res.status(500).json({ message: 'Terjadi kesalahan server' });
    if (result.length === 0) return res.status(404).json({ message: 'Email tidak ditemukan' });

    const user = result[0];
    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) return res.status(401).json({ message: 'Kata sandi salah' });

    // Buat token JWT agar frontend dapat menyimpannya
    const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, { expiresIn: '1h' });

    res.status(200).json({ message: 'Login berhasil', token });
  });
});

// ====== Jalankan Server ======
app.listen(5000, () => {
  console.log('🚀 Server berjalan di http://localhost:5000');
});

app.get('/', (req, res) => {
  // Kirimkan file index.html dari root proyek
  res.sendFile(path.join(__dirname, '..', 'index.html'));
});
