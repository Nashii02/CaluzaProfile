const { body, validationResult } = require('express-validator');

// Contact form validation and sanitization
const contactFormValidation = [
  // Honeypot field (should be empty)
  body('website')
    .optional()
    .isEmpty()
    .withMessage('Bot detected'),
  // Name validation
  body('name')
    .trim()
    .notEmpty()
    .withMessage('Name is required')
    .isLength({ max: 100 })
    .withMessage('Name must be less than 100 characters')
    .escape(),
  // Email validation
  body('email')
    .trim()
    .notEmpty()
    .withMessage('Email is required')
    .isEmail()
    .withMessage('Please provide a valid email address')
    .normalizeEmail(),
  // Message validation
  body('message')
    .trim()
    .notEmpty()
    .withMessage('Message is required')
    .isLength({ max: 1000 })
    .withMessage('Message must be less than 1000 characters')
    .escape(),
];

// Middleware to handle validation errors
const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    // Extract error messages
    const errorMessages = errors.array().map(error => error.msg);
    // For now, we'll redirect back with the first error as a query parameter
    // In a more advanced app, we might use flash messages or re-render the form with errors
    return res.redirect(`/contact?error=true&message=${encodeURIComponent(errorMessages[0])}`);
  }
  next();
};

module.exports = {
  contactFormValidation,
  handleValidationErrors
};
