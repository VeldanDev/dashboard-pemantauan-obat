# Proyek: Implementasi Notifikasi WhatsApp & Dashboard ESP32

Panduan singkat menjalankan backend dan memastikan database bekerja.

1) Atur kredensial database di `server/.env` (atau buat `.env` di root proyek):

```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=db_penyimpanan_obat
JWT_SECRET=your_jwt_secret_here
```

2) Jika Anda belum membuat tabel `users`, jalankan script inisialisasi:

```powershell
# dari folder proyek
node server/init-db.js
```

Script ini akan membuat database dan tabel `users` jika belum ada.

3) Jalankan server:

```powershell
npm start
# atau
node server/server.js
```

4) Buka frontend:
- Anda bisa membuka `register.html` dan `login.html` langsung di browser (file://),
  atau lebih baik menyajikannya lewat server (opsional) jika ingin menghindari masalah CORS/file://.

Catatan keamanan:
- Jangan gunakan user `root` tanpa password di lingkungan produksi.
- Simpan `JWT_SECRET` kuat di `.env`.
