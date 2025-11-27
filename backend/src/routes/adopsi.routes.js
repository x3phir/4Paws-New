const express = require('express');
const router = express.Router();
const AdopsiController = require('../controllers/adopsi.controller');
const upload = require('../middleware/upload.middleware');
const auth = require('../middleware/auth.middleware');

// pengajuan adopsi
router.post('/', auth, upload.single('foto_ktp'), AdopsiController.createPengajuan);

// get pengajuan by user
router.get('/me', auth, AdopsiController.getAdopsiByUser);

// approve / reject
router.put('/:id/approve', auth, AdopsiController.approvePengajuan);
router.put('/:id/reject', auth, AdopsiController.rejectPengajuan);

// get detail adopsi
router.get('/:id', auth, AdopsiController.getOne);

module.exports = router;
