const express = require('express');
const router = express.Router();
const aboutController = require('../controllers/aboutController');

// GET /about
router.get('/', aboutController.index);

module.exports = router;
