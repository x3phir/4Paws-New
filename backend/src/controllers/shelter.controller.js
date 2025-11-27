// src/controllers/shelter.controller.js
const db = require('../models');
const { Shelter, Kucing, Rescue, Donasi, KeuanganShelter, DokumentasiShelter, Adopsi, sequelize } = db;
const { Op, fn, col, cast, where } = require('sequelize');


module.exports = {
    async getById(req, res) {
        try {
            const shelter_id = parseInt(req.params.id, 10);
            const shelter = await Shelter.findByPk(shelter_id);
            if (!shelter) return res.status(404).json({ error: 'Shelter tidak ditemukan' });

            return res.json({ shelter });
        } catch (err) {
            console.error(err);
            return res.status(500).json({ error: 'Server error' });
        }
    },

    // statistik ringkas untuk halaman informasi shelter
   async getStats(req, res) {
  try {
    const shelter_id = parseInt(req.params.id, 10);

    // Ambil data langsung dari tabel shelters
    const shelter = await Shelter.findOne({
      where: { shelter_id },
      attributes: [
        'shelter_id',
        'total_kucing',
        'total_rescue',
        'total_dirawat',
        'total_adopsi'
      ]
    });

    if (!shelter) {
      return res.status(404).json({ error: 'Shelter tidak ditemukan' });
    }

    return res.json(shelter);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Server error' });
  }
},

    // dokumentasi foto
    async getDokumentasi(req, res) {
        try {
            const shelter_id = parseInt(req.params.id, 10);
            const docs = await DokumentasiShelter.findAll({ where: { shelter_id }, order: [['created_at', 'DESC']] });
            return res.json({ docs });
        } catch (err) {
            console.error(err);
            return res.status(500).json({ error: 'Server error' });
        }
    },

    // ringkasan keuangan bulan ini (mengambil dari keuangan_shelter table)
    async getFinanceSummary(req, res) {
        try {
            const shelter_id = parseInt(req.params.id, 10);

            // Awal bulan
            const startOfMonth = new Date();
            startOfMonth.setDate(1);
            startOfMonth.setHours(0, 0, 0, 0);

            // -----------------------------
            // 1. Ambil data keuangan lain (pengeluaran / pemasukan non-donasi)
            // -----------------------------
            const record = await KeuanganShelter.findOne({
                where: { shelter_id, tanggal: { [Op.gte]: startOfMonth } }
            });

            // Jika belum ada record keuangan
            const baseFinance = record ? record : {
                pemasukan_perawatan: 0,
                pemasukan_penitipan: 0,
                pengeluaran_makanan: 0,
                pengeluaran_obat: 0,
                pengeluaran_operasional: 0,
                tanggal: startOfMonth,
            };

            // -----------------------------
            // 2. Ambil total donasi dari tabel Donasi untuk bulan ini
            // -----------------------------
            const total_donasi = await Donasi.sum("nominal_donasi", {
                where: {
                    shelter_id,
                    tanggal_donasi: { [Op.gte]: startOfMonth }
                }
            }) || 0;

            // -----------------------------
            // 3. Hitung total income & expense
            // -----------------------------
            const total_income =
                Number(total_donasi) +
                Number(baseFinance.pemasukan_perawatan || 0) +
                Number(baseFinance.pemasukan_penitipan || 0);

            const total_expense =
                Number(baseFinance.pengeluaran_makanan || 0) +
                Number(baseFinance.pengeluaran_obat || 0) +
                Number(baseFinance.pengeluaran_operasional || 0);

            // -----------------------------
            // 4. Return hasil
            // -----------------------------
            return res.json({
                period: baseFinance.tanggal,
                total_income,
                total_expense,
                total_donasi,
                detail: baseFinance
            });

        } catch (err) {
            console.error(err);
            return res.status(500).json({ error: 'Server error' });
        }
    }
,

    // donation trend last 6 months (aggregation)
    async getDonationTrend6Months(req, res) {
        try {
            const shelter_id = parseInt(req.params.id, 10);

            // raw query via sequelize to group by month
            const results = await db.sequelize.query(`
    WITH months AS (
        SELECT date_trunc('month', CURRENT_DATE) - (interval '1 month' * gs.i) AS month
        FROM generate_series(0, 5) AS gs(i)
    )
    SELECT
        to_char(m.month, 'YYYY-MM') AS month,
        COALESCE(SUM(d.nominal_donasi), 0) AS total
    FROM months m
    LEFT JOIN donasi d
        ON date_trunc('month', d.tanggal_donasi) = m.month
        AND d.shelter_id = :shelter_id
    GROUP BY m.month
    ORDER BY m.month
`, {
                replacements: { shelter_id },
                type: sequelize.QueryTypes.SELECT
            });


            return res.json({ trend: results });
        } catch (err) {
            console.error(err);
            return res.status(500).json({ error: 'Server error' });
        }
    }
    ,
    async getAll(req, res) {
        try {
            const rows = await Shelter.findAll({
                attributes: { include: ['tahun_berdiri', 'total_rescue', 'total_dirawat', 'total_adopsi', 'foto_shelter', 'owner_id'] }
            });

            return res.json({ data: rows });
        } catch (err) {
            console.error(err);
            return res.status(500).json({ error: 'Server error' });
        }
    }
    ,
    async addDokumentasi(req, res) {
        try {
            const shelter_id = parseInt(req.params.id, 10);
            const shelter = await Shelter.findByPk(shelter_id);
            if (!shelter) return res.status(404).json({ error: 'Shelter tidak ditemukan' });
            if (!req.file) return res.status(400).json({ error: 'No file uploaded' });

            const keterangan = req.body.keterangan || '';
            const foto = req.file.filename;
            const doc = await DokumentasiShelter.create({ shelter_id, foto, keterangan, created_at: new Date() });
            return res.status(201).json({ doc });
        } catch (err) {
            console.error(err);
            return res.status(500).json({ error: 'Server error' });
        }
    }
};
