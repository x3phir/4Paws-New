const express = require('express');
const router = express.Router();
const RescueController = require('../controllers/rescue.controller');
const auth = require('../middleware/auth.middleware');

// assign rescue dari laporan
router.post('/', auth, RescueController.createRescue);

// list rescue per shelter
router.get('/shelter/:shelter_id', auth, RescueController.getRescueByShelter);

// tandai rescue selesai
router.put('/:id/selesai', auth, RescueController.selesaikanRescue);

module.exports = router;
