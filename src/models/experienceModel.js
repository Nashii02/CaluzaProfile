const ContentModel = require('./contentModel');

class ExperienceModel extends ContentModel {
  /**
   * Get all experiences
   * @returns {Promise<Array<Object>>}
   */
  static async getAll() {
    return await this.loadContent('experience');
  }
  
  /**
   * Get an experience by slug
   * @param {string} slug
   * @returns {Promise<Object|null>}
   */
  static async getBySlug(slug) {
    return await this.loadContentBySlug('experience', slug);
  }
}

module.exports = ExperienceModel;
