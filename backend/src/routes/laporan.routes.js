const express = require('express');
const router = express.Router();
const LaporanController = require('../controllers/laporan.controller');
const upload = require('../middleware/upload.middleware');
const auth = require('../middleware/auth.middleware');

// buat laporan kucing
router.post('/', auth, upload.single('foto_kucing'), LaporanController.create);

// list laporan
router.get('/', auth, LaporanController.list);
// get reports by logged user
router.get('/me', auth, LaporanController.getReportsByUser);

// detail laporan
router.get('/:id', auth, LaporanController.getOne);

// update status laporan
router.put('/:id/status', auth, LaporanController.updateStatus);

module.exports = router;
