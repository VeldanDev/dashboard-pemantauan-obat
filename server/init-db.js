// Script ringan untuk membuat database dan tabel users jika belum ada
// Cara pakai: atur variabel DB di server/.env lalu jalankan: node server/init-db.js

const mysql = require('mysql2/promise');
require('dotenv').config();

const DB_HOST = process.env.DB_HOST || 'localhost';
const DB_USER = process.env.DB_USER || 'root';
const DB_PASSWORD = process.env.DB_PASSWORD || '';
const DB_NAME = process.env.DB_NAME || 'db_penyimpanan_obat';

(async () => {
  try {
    // koneksi tanpa menentukan database dulu (untuk bisa membuat database)
    const conn = await mysql.createConnection({ host: DB_HOST, user: DB_USER, password: DB_PASSWORD });
    console.log('Tersambung ke MySQL (bisa membuat database)...');

    await conn.query(`CREATE DATABASE IF NOT EXISTS \`${DB_NAME}\`;`);
    console.log(`Database "${DB_NAME}" dibuat/terverifikasi.`);

    await conn.end();

    // sekarang sambung ke database yang sudah dibuat
    const conn2 = await mysql.createConnection({ host: DB_HOST, user: DB_USER, password: DB_PASSWORD, database: DB_NAME });

    const createTableSQL = `
      CREATE TABLE IF NOT EXISTS users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        nama_lengkap VARCHAR(255),
        email VARCHAR(255) UNIQUE,
        password VARCHAR(255)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
    `;

    await conn2.execute(createTableSQL);
    console.log('Tabel `users` dibuat/terverifikasi.');

    await conn2.end();
    console.log('Selesai. Anda bisa menjalankan server: npm start');
  } catch (err) {
    console.error('Gagal inisialisasi database:', err.message);
    process.exit(1);
  }
})();
