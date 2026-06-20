const ProjectModel = require('../models/projectModel');

const projectController = {
  /**
   * Render the projects list page
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   */
  index: async (req, res) => {
    try {
      const projects = await ProjectModel.getAll();
      const ogUrl = `${req.protocol}://${req.get('host')}${req.originalUrl}`;
      res.render('pages/projects', {
        title: 'Projects - Caluza Portfolio',
        description: 'A showcase of my professional and personal projects',
        projects,
        ogUrl,
        ogTitle: 'Projects - Caluza Portfolio',
        ogDescription: 'A showcase of my professional and personal projects',
        ogImage: `${req.protocol}://${req.get('host')}/assets/og-image.jpg`,
        twitterUrl: ogUrl,
        twitterTitle: 'Projects - Caluza Portfolio',
        twitterDescription: 'A showcase of my professional and personal projects',
        twitterImage: `${req.protocol}://${req.get('host')}/assets/og-image.jpg`
      });
    } catch (error) {
      console.error('Error rendering projects page:', error);
      res.status(500).render('errors/500', { error: 'Internal Server Error' });
    }
  },
  
  /**
   * Render a single project detail page
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   */
  show: async (req, res) => {
    try {
      const { slug } = req.params;
      const project = await ProjectModel.getBySlug(slug);
      if (!project) {
        return res.status(404).render('errors/404', { error: 'Project not found' });
      }
      const ogUrl = `${req.protocol}://${req.get('host')}${req.originalUrl}`;
      res.render('pages/project', {
        title: `${project.frontmatter.title} - Caluza Portfolio`,
        description: project.frontmatter.description || `Project: ${project.frontmatter.title}`,
        project,
        ogUrl,
        ogTitle: `${project.frontmatter.title} - Caluza Portfolio`,
        ogDescription: project.frontmatter.description || `Project: ${project.frontmatter.title}`,
        ogImage: project.frontmatter.image ? `${req.protocol}://${req.get('host')}/assets/${project.frontmatter.image}` : `${req.protocol}://${req.get('host')}/assets/og-image.jpg`,
        twitterUrl: ogUrl,
        twitterTitle: `${project.frontmatter.title} - Caluza Portfolio`,
        twitterDescription: project.frontmatter.description || `Project: ${project.frontmatter.title}`,
        twitterImage: project.frontmatter.image ? `${req.protocol}://${req.get('host')}/assets/${project.frontmatter.image}` : `${req.protocol}://${req.get('host')}/assets/og-image.jpg`
      });
    } catch (error) {
      console.error('Error rendering project detail page:', error);
      res.status(500).render('errors/500', { error: 'Internal Server Error' });
    }
  }
};

module.exports = projectController;
