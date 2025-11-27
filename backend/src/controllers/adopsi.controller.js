// src/controllers/adopsi.controller.js
const { Adopsi, Kucing } = require('../models');

module.exports = {
    async createPengajuan(req, res) {
        try {
            const { kucing_id } = req.body;
            const adopter_id = req.body.adopter_id || (req.user && req.user.user_id) || null;
            const foto_ktp = req.file ? req.file.path : null;
            const newAdopsi = await Adopsi.create({ adopter_id, kucing_id, tanggal_pengajuan: new Date(), status: false });
            return res.status(201).json({ data: newAdopsi });
        } catch (err) {
            console.error(err);
            return res.status(500).json({ error: 'Server error' });
        }
    },
    async getAdopsiByUser(req, res) {
        try {
            const userId = (req.user && req.user.user_id) || null;
            if (!userId) return res.status(401).json({ error: 'Unauthorized' });
            const rows = await Adopsi.findAll({ where: { adopter_id: userId }, include: [{ model: Kucing, attributes: ['kucing_id', 'nama'] }] });
            return res.json({ data: rows });
        } catch (err) {
            console.error(err);
            return res.status(500).json({ error: 'Server error' });
        }
    },
    async approvePengajuan(req, res) {
        try {
            const id = parseInt(req.params.id, 10);
            const row = await Adopsi.findByPk(id);
            if (!row) return res.status(404).json({ error: 'Adopsi tidak ditemukan' });
            row.status = true;
            await row.save();
            return res.json({ data: row });
        } catch (err) {
            console.error(err);
            return res.status(500).json({ error: 'Server error' });
        }
    },
    async rejectPengajuan(req, res) {
        try {
            const id = parseInt(req.params.id, 10);
            const row = await Adopsi.findByPk(id);
            if (!row) return res.status(404).json({ error: 'Adopsi tidak ditemukan' });
            row.status = false;
            await row.save();
            return res.json({ data: row });
        } catch (err) {
            console.error(err);
            return res.status(500).json({ error: 'Server error' });
        }
    },
    async getOne(req, res) {
        try {
            const id = parseInt(req.params.id, 10);
            const row = await Adopsi.findByPk(id);
            if (!row) return res.status(404).json({ error: 'Adopsi tidak ditemukan' });
            return res.json({ data: row });
        } catch (err) {
            console.error(err);
            return res.status(500).json({ error: 'Server error' });
        }
    }
}
