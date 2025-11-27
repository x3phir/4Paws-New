const express = require('express');
const router = express.Router();
const UsersController = require('../controllers/users.controller');
const auth = require('../middleware/auth.middleware');


router.get('/me', auth, UsersController.getProfile);
router.put('/me', auth, UsersController.updateProfile);
// upload profile photo
// profile photo upload route removed - profile photos are not used

module.exports = router;
