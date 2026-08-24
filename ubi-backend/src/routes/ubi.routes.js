const express = require('express');
const router = express.Router();
const ubiController = require('../controllers/ubi.controller');


router.post('/ubi', ubiController.trackAnalytics);

module.exports = router;