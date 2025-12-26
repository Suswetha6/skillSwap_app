const express = require('express');
const router = express.Router();
const requestController = require('../controllers/requestController');
const auth = require('../middleware/authMiddleware');

router.post('/', auth, requestController.sendRequest);
router.get('/', auth, requestController.getRequests);
router.put('/:id', auth, requestController.updateRequestStatus);

module.exports = router;
