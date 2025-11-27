const express = require('express');
const router = express.Router();
const KucingController = require('../controllers/kucing.controller');
const upload = require('../middleware/upload.middleware');
const auth = require('../middleware/auth.middleware');

// filter kucing
router.get('/', auth, KucingController.list);

// detail kucing
router.get('/:id', auth, KucingController.getById);

// tambah kucing
router.post('/', auth, upload.single('foto'), KucingController.create);

// update kucing
router.put('/:id', auth, upload.single('foto'), KucingController.update);

// hapus kucing
router.delete('/:id', auth, KucingController.delete);

module.exports = router;
