const homeController = {
  /**
   * Render the home page
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   */
  index: async (req, res) => {
    try {
      const ogUrl = `${req.protocol}://${req.get('host')}${req.originalUrl}`;
      res.render('pages/home', {
        title: 'Home - Caluza Portfolio',
        description: 'Welcome to my professional portfolio showcasing my skills, projects, and experience.',
        ogUrl,
        ogTitle: 'Home - Caluza Portfolio',
        ogDescription: 'Welcome to my professional portfolio showcasing my skills, projects, and experience.',
        ogImage: `${req.protocol}://${req.get('host')}/assets/og-image.jpg`,
        twitterUrl: ogUrl,
        twitterTitle: 'Home - Caluza Portfolio',
        twitterDescription: 'Welcome to my professional portfolio showcasing my skills, projects, and experience.',
        twitterImage: `${req.protocol}://${req.get('host')}/assets/og-image.jpg`,
        projects: []
      });
    } catch (error) {
      console.error('Error rendering home page:', error);
      res.status(500).render('errors/500', { error: 'Internal Server Error' });
    }
  }
};

module.exports = homeController;
