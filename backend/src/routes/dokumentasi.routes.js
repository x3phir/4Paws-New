const express = require('express');
const router = express.Router();
const DokumentasiController = require('../controllers/dokumentasi.controller');
const upload = require('../middleware/upload.middleware');
const auth = require('../middleware/auth.middleware');

router.get('/shelter/:id', auth, DokumentasiController.getByShelter);
router.post('/shelter/:id', auth, upload.single('foto'), DokumentasiController.create);

module.exports = router;
