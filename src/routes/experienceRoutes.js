const express = require('express');
const router = express.Router();
const experienceController = require('../controllers/experienceController');

// GET /experience
router.get('/', experienceController.index);
// GET /experience/:slug
router.get('/:slug', experienceController.show);

module.exports = router;
