const express = require('express');
const router = express.Router();
const ShelterController = require('../controllers/shelter.controller');
const upload = require('../middleware/upload.middleware'); 
const auth = require('../middleware/auth.middleware');

// info shelter lengkap
try{
    router.get('/', auth, ShelterController.getAll);
} catch (error) {
    console.error("Error setting up GET /shelter route:", error);
}
router.get('/:id', auth, ShelterController.getById);

// ringkasan pemasukan/pengeluaran
router.get('/:id/ringkasan-keuangan', auth, ShelterController.getFinanceSummary);

router.get('/:id/stats', auth, ShelterController.getStats);

// grafik donasi 6 bulan
router.get('/:id/grafik-donasi', auth, ShelterController.getDonationTrend6Months);

// dokumentasi shelter
router.get('/:id/dokumentasi', auth, ShelterController.getDokumentasi);
router.post('/:id/dokumentasi', auth, upload.single('foto'), ShelterController.addDokumentasi);

module.exports = router;
