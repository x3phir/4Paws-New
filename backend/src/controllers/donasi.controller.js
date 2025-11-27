// src/controllers/donasi.controller.js
const { Donasi, KeuanganShelter, Users, Shelter } = require('../models');
const fs = require('fs');
const path = require('path');

module.exports = {
    // create donation (multipart: bukti_transfer file)
    async create(req, res) {
        try {
            console.log('File received:', req.file);
            const { shelter_id, nominal_donasi } = req.body;
            const donatur_id = req.user && req.user.user_id;
            const bukti_transfer = req.file ? req.file.path : null; // saved local path

            // create donation record
            const donation = await Donasi.create({
                donatur_id,
                shelter_id,
                nominal_donasi,
                bukti_transfer,
                tanggal_donasi: new Date()
            });

            // Update keuangan_shelter: add pemasukan_donasi for this month (best effort)
            // find existing month record
            const monthStart = new Date(); monthStart.setDate(1); monthStart.setHours(0, 0, 0, 0);
            let finance = await KeuanganShelter.findOne({ where: { shelter_id, tanggal: monthStart } });

            if (!finance) {
                // create new month record
                finance = await KeuanganShelter.create({
                    shelter_id,
                    tanggal: monthStart,
                    pemasukan_donasi: nominal_donasi || 0,
                    pemasukan_perawatan: 0,
                    pemasukan_penitipan: 0,
                    pengeluaran_makanan: 0,
                    pengeluaran_obat: 0,
                    pengeluaran_operasional: 0
                });
            } else {
                // increment pemasukan_donasi
                finance.pemasukan_donasi = Number(finance.pemasukan_donasi || 0) + Number(nominal_donasi || 0);
                await finance.save();
            }

            return res.status(201).json({ message: 'Donasi tercatat (pending konfirmasi)', donation });
        } catch (err) {
            console.error(err);
            return res.status(500).json({ error: 'Server error' });
        }
    },


    // list donations (optionally by shelter)
    async listByShelter(req, res) {
        try {
            const shelter_id = parseInt(req.params.id, 10);
            const rows = await Donasi.findAll({ where: { shelter_id }, include: [{ model: Users, as: 'User', attributes: ['user_id', 'nama_lengkap', 'email'] }] });
            return res.json({ data: rows });
        } catch (err) {
            console.error(err);
            return res.status(500).json({ error: 'Server error' });
        }
    },

    // donor history
    async historyByUser(req, res) {
        try {
            const user_id = parseInt(req.params.id, 10);
            const rows = await Donasi.findAll({ where: { donatur_id: user_id }, include: [{ model: Shelter }] });
            return res.json({ data: rows });
        } catch (err) {
            console.error(err);
            return res.status(500).json({ error: 'Server error' });
        }
    }
    ,
    async getDonasiByUser(req, res) {
        try {
            const userId = (req.user && req.user.user_id) || null;
            if (!userId) return res.status(401).json({ error: 'Unauthorized' });
            const rows = await Donasi.findAll({ where: { donatur_id: userId }, include: [{ model: Shelter }] });
            return res.json({ data: rows });
        } catch (err) {
            console.error(err);
            return res.status(500).json({ error: 'Server error' });
        }
    }
    ,
    async getTotalDonasiByShelter(req, res) {
        try {
            const shelter_id = parseInt(req.params.shelter_id || req.params.id, 10);
            const total = await Donasi.sum('nominal_donasi', { where: { shelter_id } });
            return res.json({ shelter_id, total: Number(total || 0) });
        } catch (err) {
            console.error(err);
            return res.status(500).json({ error: 'Server error' });
        }
    }
    ,
    async getRiwayatDonasi(req, res) {
        // alias for listByShelter
        return module.exports.listByShelter(req, res);
    }
};
