const ContentModel = require('./contentModel');

class CertificationModel extends ContentModel {
  /**
   * Get all certifications
   * @returns {Promise<Array<Object>>}
   */
  static async getAll() {
    return await this.loadContent('certifications');
  }
  
  /**
   * Get a certification by slug
   * @param {string} slug
   * @returns {Promise<Object|null>}
   */
  static async getBySlug(slug) {
    return await this.loadContentBySlug('certifications', slug);
  }
}

module.exports = CertificationModel;
