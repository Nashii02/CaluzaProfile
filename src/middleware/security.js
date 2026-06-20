const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const csurf = require('csurf');

// Helmet.js for secure HTTP headers
const securityHeaders = helmet();

// Rate limiting for contact form (5 requests per 15 minutes per IP)
const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // limit each IP to 5 requests per windowMs
  message: 'Too many requests from this IP, please try again after 15 minutes.',
  standardHeaders: true, // Return rate limit info in the `RateLimit-*` headers
  legacyHeaders: false, // Disable the `X-RateLimit-*` headers
});

// CSRF protection middleware
const csrfProtection = csurf({ cookie: true });

module.exports = {
  securityHeaders,
  contactLimiter,
  csrfProtection
};
