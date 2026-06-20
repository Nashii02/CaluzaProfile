const express = require('express');
const router = express.Router();
const skillController = require('../controllers/skillController');

// GET /skills
router.get('/', skillController.index);

module.exports = router;
