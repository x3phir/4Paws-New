// src/controllers/keuangan.controller.js
const { KeuanganShelter } = require('../models');

module.exports = {
  async createOrUpdateMonth(req, res) {
    try {
      const { shelter_id, tanggal } = req.body;
      const monthStart = tanggal ? new Date(tanggal) : new Date();
      monthStart.setDate(1); monthStart.setHours(0,0,0,0);

      const payload = {
        shelter_id,
        tanggal: monthStart,
        pemasukan_donasi: req.body.pemasukan_donasi || 0,
        pemasukan_perawatan: req.body.pemasukan_perawatan || 0,
        pemasukan_penitipan: req.body.pemasukan_penitipan || 0,
        pengeluaran_makanan: req.body.pengeluaran_makanan || 0,
        pengeluaran_obat: req.body.pengeluaran_obat || 0,
        pengeluaran_operasional: req.body.pengeluaran_operasional || 0
      };

      // upsert: try find then update or create
      let rec = await KeuanganShelter.findOne({ where: { shelter_id, tanggal: monthStart } });
      if (rec) {
        await rec.update(payload);
        return res.json({ message: 'Keuangan bulan diupdate', rec });
      } else {
        const created = await KeuanganShelter.create(payload);
        return res.status(201).json({ message: 'Keuangan bulan dibuat', rec: created });
      }
    } catch (err) {
      console.error(err);
      return res.status(500).json({ error: 'Server error' });
    }
  },

  async getMonth(req, res) {
    try {
      const shelter_id = parseInt(req.params.id, 10);
      const tanggal = req.query.tanggal ? new Date(req.query.tanggal) : new Date();
      tanggal.setDate(1); tanggal.setHours(0,0,0,0);
      const rec = await KeuanganShelter.findOne({ where: { shelter_id, tanggal } });
      return res.json({ rec });
    } catch (err) {
      console.error(err);
      return res.status(500).json({ error: 'Server error' });
    }
  }
};
