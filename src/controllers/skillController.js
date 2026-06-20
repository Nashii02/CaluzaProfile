const SkillModel = require('../models/skillModel');

const skillController = {
  /**
   * Render the skills page
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   */
  index: async (req, res) => {
    try {
      const skillsData = await SkillModel.getAll();
      if (!skillsData) {
        return res.status(404).render('errors/404', { error: 'Page not found' });
      }
      const ogUrl = `${req.protocol}://${req.get('host')}${req.originalUrl}`;
      res.render('pages/skills', {
        title: skillsData.frontmatter.title || 'Skills - Caluza Portfolio',
        description: skillsData.frontmatter.description || 'My technical skills and expertise',
        skills: skillsData,
        ogUrl,
        ogTitle: skillsData.frontmatter.title || 'Skills - Caluza Portfolio',
        ogDescription: skillsData.frontmatter.description || 'My technical skills and expertise',
        ogImage: `${req.protocol}://${req.get('host')}/assets/og-image.jpg`,
        twitterUrl: ogUrl,
        twitterTitle: skillsData.frontmatter.title || 'Skills - Caluza Portfolio',
        twitterDescription: skillsData.frontmatter.description || 'My technical skills and expertise',
        twitterImage: `${req.protocol}://${req.get('host')}/assets/og-image.jpg`
      });
    } catch (error) {
      console.error('Error rendering skills page:', error);
      res.status(500).render('errors/500', { error: 'Internal Server Error' });
    }
  }
};

module.exports = skillController;
