const express = require('express');
const router = express.Router();
const contactController = require('../controllers/contactController');
const { securityHeaders, contactLimiter, csrfProtection } = require('../middleware/security');
const { contactFormValidation, handleValidationErrors } = require('../middleware/validator');

// Apply security headers to all routes
router.use(securityHeaders);

// GET /contact - render the form
router.get('/', csrfProtection, contactController.index);

// POST /contact - handle form submission
// Apply rate limiting, CSRF protection, validation, and error handling
router.post(
  '/',
  contactLimiter, // rate limiting
  csrfProtection, // CSRF protection
  contactFormValidation, // validation and sanitization
  handleValidationErrors, // handle validation errors
  contactController.submit
);

module.exports = router;
