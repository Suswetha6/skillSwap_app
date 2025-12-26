const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const auth = require('../middleware/authMiddleware');

router.get('/', auth, userController.getUsers);
router.get('/me', auth, userController.getProfile);
router.put('/profile', auth, userController.updateProfile);

module.exports = router;
