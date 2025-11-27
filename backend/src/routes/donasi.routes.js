const express = require('express');
const router = express.Router();
const DonasiController = require('../controllers/donasi.controller');
const upload = require('../middleware/upload.middleware');
const auth = require('../middleware/auth.middleware');

// melakukan donasi
router.post('/', auth, upload.single('bukti_transfer'), DonasiController.create);

// get donasi user
router.get('/me', auth, DonasiController.getDonasiByUser);

// total donasi shelter
router.get('/total/:shelter_id', auth, DonasiController.getTotalDonasiByShelter);

// riwayat donasi shelter
router.get('/shelter/:shelter_id', auth, DonasiController.getRiwayatDonasi);

module.exports = router;
