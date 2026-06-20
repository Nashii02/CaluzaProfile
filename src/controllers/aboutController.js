const ContentModel = require('../models/contentModel');

const aboutController = {
  /**
   * Render the about page
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   */
  index: async (req, res) => {
    try {
      const aboutContent = await ContentModel.loadContentBySlug('', 'about');
      if (!aboutContent) {
        return res.status(404).render('errors/404', { error: 'Page not found' });
      }
      const ogUrl = `${req.protocol}://${req.get('host')}${req.originalUrl}`;
      res.render('pages/about', {
        title: aboutContent.frontmatter.title || 'About - Caluza Portfolio',
        description: aboutContent.frontmatter.description || 'About me',
        about: aboutContent,
        ogUrl,
        ogTitle: aboutContent.frontmatter.title || 'About - Caluza Portfolio',
        ogDescription: aboutContent.frontmatter.description || 'About me',
        ogImage: `${req.protocol}://${req.get('host')}/assets/og-image.jpg`,
        twitterUrl: ogUrl,
        twitterTitle: aboutContent.frontmatter.title || 'About - Caluza Portfolio',
        twitterDescription: aboutContent.frontmatter.description || 'About me',
        twitterImage: `${req.protocol}://${req.get('host')}/assets/og-image.jpg`
      });
    } catch (error) {
      console.error('Error rendering about page:', error);
      res.status(500).render('errors/500', { error: 'Internal Server Error' });
    }
  }
};

module.exports = aboutController;
