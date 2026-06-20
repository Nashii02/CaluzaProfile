const ExperienceModel = require('../models/experienceModel');

const experienceController = {
  /**
   * Render the experience list page
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   */
  index: async (req, res) => {
    try {
      const experiences = await ExperienceModel.getAll();
      const ogUrl = `${req.protocol}://${req.get('host')}${req.originalUrl}`;
      res.render('pages/experience', {
        title: 'Experience - Caluza Portfolio',
        description: 'My professional experience and work history',
        experiences,
        ogUrl,
        ogTitle: 'Experience - Caluza Portfolio',
        ogDescription: 'My professional experience and work history',
        ogImage: `${req.protocol}://${req.get('host')}/assets/og-image.jpg`,
        twitterUrl: ogUrl,
        twitterTitle: 'Experience - Caluza Portfolio',
        twitterDescription: 'My professional experience and work history',
        twitterImage: `${req.protocol}://${req.get('host')}/assets/og-image.jpg`
      });
    } catch (error) {
      console.error('Error rendering experience page:', error);
      res.status(500).render('errors/500', { error: 'Internal Server Error' });
    }
  },
  
  /**
   * Render a single experience detail page
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   */
  show: async (req, res) => {
    try {
      const { slug } = req.params;
      const experience = await ExperienceModel.getBySlug(slug);
      if (!experience) {
        return res.status(404).render('errors/404', { error: 'Experience not found' });
      }
      const ogUrl = `${req.protocol}://${req.get('host')}${req.originalUrl}`;
      res.render('pages/experience-detail', {
        title: `${experience.frontmatter.title} - Caluza Portfolio`,
        description: experience.frontmatter.description || `Experience: ${experience.frontmatter.title}`,
        experience,
        ogUrl,
        ogTitle: `${experience.frontmatter.title} - Caluza Portfolio`,
        ogDescription: experience.frontmatter.description || `Experience: ${experience.frontmatter.title}`,
        ogImage: experience.frontmatter.image ? `${req.protocol}://${req.get('host')}/assets/${experience.frontmatter.image}` : `${req.protocol}://${req.get('host')}/assets/og-image.jpg`,
        twitterUrl: ogUrl,
        twitterTitle: `${experience.frontmatter.title} - Caluza Portfolio`,
        twitterDescription: experience.frontmatter.description || `Experience: ${experience.frontmatter.title}`,
        twitterImage: experience.frontmatter.image ? `${req.protocol}://${req.get('host')}/assets/${experience.frontmatter.image}` : `${req.protocol}://${req.get('host')}/assets/og-image.jpg`
      });
    } catch (error) {
      console.error('Error rendering experience detail page:', error);
      res.status(500).render('errors/500', { error: 'Internal Server Error' });
    }
  }
};

module.exports = experienceController;
