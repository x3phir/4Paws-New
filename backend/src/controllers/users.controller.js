// src/controllers/auth.controller.js
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { Users } = require('../models'); // models/index.js must export Users

const JWT_EXPIRES_IN = '7d';

module.exports = {
    async register(req, res) {
        try {
            const { nama_lengkap, email, password, no_telp, alamat } = req.body;
            if (!nama_lengkap || !email || !password) {
                return res.status(400).json({ error: 'nama_lengkap, email, password wajib.' });
            }

            const existing = await Users.findOne({ where: { email } });
            if (existing) return res.status(400).json({ error: 'Email sudah terdaftar.' });

            const hash = await bcrypt.hash(password, 10);
            const user = await Users.create({
                nama_lengkap, email, password: hash, no_telp, alamat, is_admin: false
            });

            return res.status(201).json({
                message: 'Registrasi berhasil',
                user: { user_id: user.user_id, nama_lengkap: user.nama_lengkap, email: user.email }
            });
        } catch (err) {
            console.error(err);
            return res.status(500).json({ error: 'Server error' });
        }
    },

    async login(req, res) {
        try {
            const { email, password } = req.body;
            if (!email || !password) return res.status(400).json({ error: 'Email & password wajib.' });

            const user = await Users.findOne({ where: { email } });
            if (!user) return res.status(400).json({ error: 'Email atau password salah.' });

            // Note: Users model must have `password` column (hashed)
            const valid = await bcrypt.compare(password, user.password);
            if (!valid) return res.status(400).json({ error: 'Email atau password salah.' });

            const payload = { user_id: user.user_id, email: user.email, is_admin: user.is_admin };
            const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });

            return res.json({
                message: 'Login berhasil',
                token,
                user: {
                    user_id: user.user_id,
                    nama_lengkap: user.nama_lengkap,
                    email: user.email,
                    no_telp: user.no_telp,
                    alamat: user.alamat,
                    is_admin: user.is_admin
                }
            });
        } catch (err) {
            console.error(err);
            return res.status(500).json({ error: 'Server error' });
        }
    }
    ,
    async getProfile(req, res) {
        try {
            const user_id = req.user && req.user.user_id;
            if (!user_id) return res.status(401).json({ error: 'Unauthorized' });
            const user = await Users.findByPk(user_id);
            if (!user) return res.status(404).json({ error: 'User not found' });
            return res.json({ user: { user_id: user.user_id, nama_lengkap: user.nama_lengkap, email: user.email, no_telp: user.no_telp, alamat: user.alamat } });
        } catch (err) {
            console.error(err);
            return res.status(500).json({ error: 'Server error' });
        }
    }
    ,
    async updateProfile(req, res) {
        try {
            const user_id = req.user && req.user.user_id;
            if (!user_id) return res.status(401).json({ error: 'Unauthorized' });
            const user = await Users.findByPk(user_id);
            if (!user) return res.status(404).json({ error: 'User not found' });
            const { nama_lengkap, email, no_telp, alamat, password } = req.body;
            if (nama_lengkap) user.nama_lengkap = nama_lengkap;
            if (email) user.email = email;
            if (no_telp) user.no_telp = no_telp;
            if (alamat) user.alamat = alamat;
            if (password) user.password = await bcrypt.hash(password, 10);
            await user.save();
            return res.json({ user: { user_id: user.user_id, nama_lengkap: user.nama_lengkap, email: user.email, no_telp: user.no_telp, alamat: user.alamat } });
        } catch (err) {
            console.error(err);
            return res.status(500).json({ error: 'Server error' });
        }
    }
    ,
    // uploadPhoto removed: profile photo not used
};
