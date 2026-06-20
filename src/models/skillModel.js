const ContentModel = require('./contentModel');

class SkillModel extends ContentModel {
  /**
   * Get skills from the single markdown file
   * @returns {Promise<Object|null>}
   */
  static async getAll() {
    return await this.loadContentBySlug('', 'skills');
  }
}

module.exports = SkillModel;
