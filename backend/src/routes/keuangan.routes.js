const express = require('express');
const router = express.Router();
const KeuanganController = require('../controllers/keuangan.controller');
const auth = require('../middlewares/auth.middleware');

// tambah data keuangan
router.post('/', auth, KeuanganController.create);


// get data keuangan shelter
router.get('/shelter/:id', auth, KeuanganController.getByShelter);

module.exports = router;