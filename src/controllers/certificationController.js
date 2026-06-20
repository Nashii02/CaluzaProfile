const ContentModel = require('../models/contentModel');

const certificationController = {
  /**
   * Render the certifications list page
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   */
  index: async (req, res) => {
    try {
      const certifications = await ContentModel.loadContent('certifications');
      const ogUrl = `${req.protocol}://${req.get('host')}${req.originalUrl}`;
      res.render('pages/certifications', {
        title: 'Certifications - Caluza Portfolio',
        description: 'My professional certifications and accomplishments',
        certifications,
        ogUrl,
        ogTitle: 'Certifications - Caluza Portfolio',
        ogDescription: 'My professional certifications and accomplishments',
        ogImage: `${req.protocol}://${req.get('host')}/assets/og-image.jpg`,
        twitterUrl: ogUrl,
        twitterTitle: 'Certifications - Caluza Portfolio',
        twitterDescription: 'My professional certifications and accomplishments',
        twitterImage: `${req.protocol}://${req.get('host')}/assets/og-image.jpg`
      });
    } catch (error) {
      console.error('Error rendering certifications page:', error);
      res.status(500).render('errors/500', { error: 'Internal Server Error' });
    }
  },
  
  /**
   * Render a single certification detail page
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   */
  show: async (req, res) => {
    try {
      const { slug } = req.params;
      const certification = await ContentModel.loadContentBySlug('certifications', slug);
      if (!certification) {
        return res.status(404).render('errors/404', { error: 'Certification not found' });
      }
      const ogUrl = `${req.protocol}://${req.get('host')}${req.originalUrl}`;
      res.render('pages/certification', {
        title: `${certification.frontmatter.title} - Caluza Portfolio`,
        description: certification.frontmatter.description || `Certification: ${certification.frontmatter.title}`,
        certification,
        ogUrl,
        ogTitle: `${certification.frontmatter.title} - Caluza Portfolio`,
        ogDescription: certification.frontmatter.description || `Certification: ${certification.frontmatter.title}`,
        ogImage: certification.frontmatter.image ? `${req.protocol}://${req.get('host')}/assets/${certification.frontmatter.image}` : `${req.protocol}://${req.get('host')}/assets/og-image.jpg`,
        twitterUrl: ogUrl,
        twitterTitle: `${certification.frontmatter.title} - Caluza Portfolio`,
        twitterDescription: certification.frontmatter.description || `Certification: ${certification.frontmatter.title}`,
        twitterImage: certification.frontmatter.image ? `${req.protocol}://${req.get('host')}/assets/${certification.frontmatter.image}` : `${req.protocol}://${req.get('host')}/assets/og-image.jpg`
      });
    } catch (error) {
      console.error('Error rendering certification detail page:', error);
      res.status(500).render('errors/500', { error: 'Internal Server Error' });
    }
  }
};

module.exports = certificationController;
