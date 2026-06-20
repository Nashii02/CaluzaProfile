const express = require('express');
const router = express.Router();
const projectController = require('../controllers/projectController');

// GET /projects
router.get('/', projectController.index);
// GET /projects/:slug
router.get('/:slug', projectController.show);

module.exports = router;
