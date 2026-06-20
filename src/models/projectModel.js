const ContentModel = require('./contentModel');

class ProjectModel extends ContentModel {
  /**
   * Get all projects
   * @returns {Promise<Array<Object>>}
   */
  static async getAll() {
    return await this.loadContent('projects');
  }
  
  /**
   * Get a project by slug
   * @param {string} slug
   * @returns {Promise<Object|null>}
   */
  static async getBySlug(slug) {
    return await this.loadContentBySlug('projects', slug);
  }
}

module.exports = ProjectModel;
