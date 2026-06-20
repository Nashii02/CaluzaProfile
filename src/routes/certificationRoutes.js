const express = require('express');
const router = express.Router();
const certificationController = require('../controllers/certificationController');

// GET /certifications
router.get('/', certificationController.index);
// GET /certifications/:slug
router.get('/:slug', certificationController.show);

module.exports = router;
