import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import db from '../models/db.js';
import dotenv from 'dotenv';
dotenv.config();

const router = express.Router();

// REGISTER
router.post('/register', (req, res) => {
  const { name, email, password } = req.body;
  const hash = bcrypt.hashSync(password, 10);

  const sql = 'INSERT INTO users (name, email, password_hash) VALUES (?, ?, ?)';
  db.query(sql, [name, email, hash], (err, result) => {
    if (err) {
      console.error(err);
      return res.status(400).json({ message: 'Email sudah digunakan' });
    }
    res.json({ message: 'Registrasi berhasil' });
  });
});

// LOGIN
router.post('/login', (req, res) => {
  const { email, password } = req.body;

  const sql = 'SELECT * FROM users WHERE email = ?';
  db.query(sql, [email], (err, results) => {
    if (err || results.length === 0)
      return res.status(401).json({ message: 'Email tidak ditemukan' });

    const user = results[0];
    const valid = bcrypt.compareSync(password, user.password_hash);
    if (!valid) return res.status(401).json({ message: 'Password salah' });

    const token = jwt.sign({ id: user.id, email: user.email }, process.env.JWT_SECRET, { expiresIn: '1h' });
    res.json({ message: 'Login berhasil', token });
  });
});

export default router;
