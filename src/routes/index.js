const express = require('express');
const router = express.Router();

// Import route modules
const homeRoutes = require('./homeRoutes');
const aboutRoutes = require('./aboutRoutes');
const projectRoutes = require('./projectRoutes');
const experienceRoutes = require('./experienceRoutes');
const skillRoutes = require('./skillRoutes');
const certificationRoutes = require('./certificationRoutes');
const contactRoutes = require('./contactRoutes');

// Mount each route module on its path
router.use('/', homeRoutes);
router.use('/about', aboutRoutes);
router.use('/projects', projectRoutes);
router.use('/experience', experienceRoutes);
router.use('/skills', skillRoutes);
router.use('/certifications', certificationRoutes);
router.use('/contact', contactRoutes);

module.exports = router;
