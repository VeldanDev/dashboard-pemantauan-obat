-- Inisialisasi database dan tabel users
CREATE DATABASE IF NOT EXISTS `db_penyimpanan_obat`;
USE `db_penyimpanan_obat`;

CREATE TABLE IF NOT EXISTS `users` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `nama_lengkap` VARCHAR(255),
  `email` VARCHAR(255) UNIQUE,
  `password` VARCHAR(255)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
