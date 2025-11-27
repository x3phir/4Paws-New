// src/controllers/kucing.controller.js
const { Kucing, Shelter } = require('../models');
const { Op } = require('sequelize');

module.exports = {
    async list(req, res) {
        try {
            const { lokasi, usia_min, usia_max, gender, shelter_id } = req.query;
            const where = {};
            if (lokasi) where.lokasi = { [Op.iLike]: `%${lokasi}%` };
            if (gender) where.gender = gender;
            if (shelter_id) where.shelter_id = shelter_id;
            if (usia_min || usia_max) {
                where.usia = {};
                if (usia_min) where.usia[Op.gte] = Number(usia_min);
                if (usia_max) where.usia[Op.lte] = Number(usia_max);
            }

            const rows = await Kucing.findAll({ where });
            return res.json({ data: rows });
        } catch (err) {
            console.error(err);
            return res.status(500).json({ error: 'Server error' });
        }
    },

    async getById(req, res) {
        try {
            const kucing_id = parseInt(req.params.id, 10);
            const cat = await Kucing.findByPk(kucing_id);
            if (!cat) return res.status(404).json({ error: 'Kucing tidak ditemukan' });
            return res.json({ data: cat });
        } catch (err) {
            console.error(err);
            return res.status(500).json({ error: 'Server error' });
        }
    },

    async create(req, res) {
        try {
            // req.file optionally for foto
            const payload = { ...req.body };
            if (req.file) payload.foto = req.file.path;
            const cat = await Kucing.create(payload);
            return res.status(201).json({ data: cat });
        } catch (err) {
            console.error(err);
            return res.status(400).json({ error: err.message });
        }
    },

    async updateStatus(req, res) {
        try {
            const kucing_id = parseInt(req.params.id, 10);
            const cat = await Kucing.findByPk(kucing_id);
            if (!cat) return res.status(404).json({ error: 'Kucing tidak ditemukan' });
            if (req.body.status !== undefined) {
                cat.status = req.body.status;
            }
            await cat.save();
            return res.json({ data: cat });
        } catch (err) {
            console.error(err);
            return res.status(500).json({ error: 'Server error' });
        }
    }
    ,
    async update(req, res) {
        try {
            const kucing_id = parseInt(req.params.id, 10);
            const cat = await Kucing.findByPk(kucing_id);
            if (!cat) return res.status(404).json({ error: 'Kucing tidak ditemukan' });
            const payload = { ...req.body };
            if (req.file) payload.foto = req.file.path;
            await cat.update(payload);
            return res.json({ data: cat });
        } catch (err) {
            console.error(err);
            return res.status(500).json({ error: 'Server error' });
        }
    }
    ,
    async delete(req, res) {
        try {
            const kucing_id = parseInt(req.params.id, 10);
            const cat = await Kucing.findByPk(kucing_id);
            if (!cat) return res.status(404).json({ error: 'Kucing tidak ditemukan' });
            await cat.destroy();
            return res.json({ message: 'Kucing dihapus' });
        } catch (err) {
            console.error(err);
            return res.status(500).json({ error: 'Server error' });
        }
    }
};
