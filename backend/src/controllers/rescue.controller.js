// src/controllers/rescue.controller.js
const { Rescue, LaporanKucing, Shelter } = require('../models');

module.exports = {
  async assignRescue(req, res) {
    try {
      const { shelter_id, laporan_id, tanggal_rescue } = req.body;
      const r = await Rescue.create({
        shelter_id,
        laporan_id,
        tanggal_rescue: tanggal_rescue ? new Date(tanggal_rescue) : new Date(),
        status: true
      });

      // optional: set laporan status false (handled by business rule)
      await LaporanKucing.update({ status: false }, { where: { laporan_id } });

      return res.status(201).json({ message: 'Rescue assigned', rescue: r });
    } catch (err) {
      console.error(err);
      return res.status(500).json({ error: 'Server error' });
    }
  },

  async markCompleted(req, res) {
    try {
      const rescue_id = parseInt(req.params.id, 10);
      const r = await Rescue.findByPk(rescue_id);
      if (!r) return res.status(404).json({ error: 'Rescue not found' });

      r.status = false;
      await r.save();

      return res.json({ message: 'Rescue marked completed', rescue: r });
    } catch (err) {
      console.error(err);
      return res.status(500).json({ error: 'Server error' });
    }
  },

  async listByShelter(req, res) {
    try {
      const shelter_id = parseInt(req.params.id,10);
      const rows = await Rescue.findAll({ where: { shelter_id } });
      return res.json({ data: rows });
    } catch (err) {
      console.error(err);
      return res.status(500).json({ error: 'Server error' });
    }
  }
};
