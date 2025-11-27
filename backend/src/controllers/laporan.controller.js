// src/controllers/laporan.controller.js
const { LaporanKucing } = require('../models');

module.exports = {
    async create(req, res) {
        try {
            // req.body: latitude, longitude, kondisi
            const { latitude, longitude, kondisi } = req.body;
            const pelapor_id = req.user && req.user.user_id;
            const foto_kucing = req.file ? req.file.path : null;

            const laporan = await LaporanKucing.create({
                pelapor_id,
                latitude,
                longitude,
                foto_kucing,
                kondisi,
                // new reports should start as pending (false) and be reviewed/updated later
                status: "pending",
                created_at: new Date()
            });

            return res.status(201).json({ message: 'Laporan terkirim', laporan });
        } catch (err) {
            console.error(err);
            return res.status(500).json({ error: 'Server error' });
        }
    },
    async getReportsByUser(req, res) {
        try {
            const userId = (req.user && req.user.user_id) || null;
            if (!userId) return res.status(401).json({ error: 'Unauthorized' });
            const rows = await LaporanKucing.findAll({ where: { pelapor_id: userId }, order: [['created_at', 'DESC']] });
            return res.json({ data: rows });
        } catch (err) {
            console.error(err);
            return res.status(500).json({ error: 'Server error' });
        }
    }
    ,

    async list(req, res) {
        try {
            const rows = await LaporanKucing.findAll({ order: [['created_at', 'DESC']] });
            console.log(rows)
            return res.json({ data: rows });
        } catch (err) {
            console.error(err);
            return res.status(500).json({ error: 'Server error' });
        }
    }
    ,
    async getOne(req, res) {
        try {
            const id = parseInt(req.params.id, 10);
            const row = await LaporanKucing.findByPk(id);
            if (!row) return res.status(404).json({ error: 'Laporan tidak ditemukan' });
            return res.json({ data: row });
        } catch (err) {
            console.error(err);
            return res.status(500).json({ error: 'Server error' });
        }
    }
    ,
    async updateStatus(req, res) {
        try {
            const id = parseInt(req.params.id, 10);
            const row = await LaporanKucing.findByPk(id);
            if (!row) return res.status(404).json({ error: 'Laporan tidak ditemukan' });
            if (req.body.status !== undefined) {
                row.status = req.body.status;
            }
            await row.save();
            return res.json({ data: row });
        } catch (err) {
            console.error(err);
            return res.status(500).json({ error: 'Server error' });
        }
    }
};
