const express = require('express');
const router = express.Router();
const requireAuth = require('../middleware/requireAuth');
const metricsController = require('../controllers/metricsController');

router.get('/', requireAuth, metricsController.getStats);

module.exports = router;