const emailService = require('../services/emailService');

const contactController = {
  /**
   * Render the contact page
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   */
  index: async (req, res) => {
    try {
      const csrfToken = req.csrfToken ? req.csrfToken() : '';
      res.render('pages/contact', {
        title: 'Contact - Caluza Portfolio',
        description: 'Get in touch with me for collaborations, opportunities, or just to say hello.',
        success: req.query.success === 'true',
        error: req.query.error === 'true',
        message: req.query.message || '',
        csrfToken
      });
    } catch (error) {
      console.error('Error rendering contact page:', error);
      res.status(500).render('errors/500', { error: 'Internal Server Error' });
    }
  },
  
  /**
   * Handle contact form submission
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   */
  submit: async (req, res) => {
    try {
      // At this point, the request has been validated by middleware
      const { name, email, message } = req.body;
      
      // Send email
      await emailService.sendContactEmail({
        name,
        email,
        message
      });
      
      // Redirect to contact page with success message
      res.redirect('/contact?success=true');
    } catch (error) {
      console.error('Error processing contact form:', error);
      res.redirect('/contact?error=true');
    }
  }
};

module.exports = contactController;
