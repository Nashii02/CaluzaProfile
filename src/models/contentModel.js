const fs = require('fs');
const path = require('path');
const matter = require('gray-matter');
const MarkdownIt = require('markdown-it');
const markdownIt = new MarkdownIt({
  html: true,
  linkify: true,
  typographer: true
});

class ContentModel {
  /**
   * Load all markdown files from a directory
   * @param {string} directory - Relative path from content/ directory
   * @returns {Promise<Array<Object>>} - Array of { slug, frontmatter, content }
   */
  static async loadContent(directory) {
    const contentDir = path.join(process.cwd(), 'content', directory);
    const files = await fs.promises.readdir(contentDir);
    const markdownFiles = files.filter(file => path.extname(file) === '.md');
    
    const contentPromises = markdownFiles.map(async (file) => {
      const filePath = path.join(contentDir, file);
      const fileContents = await fs.promises.readFile(filePath, 'utf8');
      const { data, content } = matter(fileContents);
      return {
        slug: path.parse(file).name.replace(/^\d{4}-\d{2}-\d{2}-/, ''), // Remove date prefix if present
        frontmatter: data,
        content: markdownIt.render(content)
      };
    });
    
    return Promise.all(contentPromises);
  }
  
  /**
   * Load a single markdown file by slug
   * @param {string} directory - Relative path from content/ directory
   * @param {string} slug - The slug of the content (without extension)
   * @returns {Promise<Object|null>} - { slug, frontmatter, content } or null if not found
   */
  static async loadContentBySlug(directory, slug) {
    // Try to find file with date prefix or without
    const contentDir = path.join(process.cwd(), 'content', directory);
    const files = await fs.promises.readdir(contentDir);
    const matchingFiles = files.filter(file => {
      const fileSlug = path.parse(file).name.replace(/^\d{4}-\d{2}-\d{2}-/, '');
      return fileSlug === slug && path.extname(file) === '.md';
    });
    
    if (matchingFiles.length === 0) {
      return null;
    }
    
    const filePath = path.join(contentDir, matchingFiles[0]);
    const fileContents = await fs.promises.readFile(filePath, 'utf8');
    const { data, content } = matter(fileContents);
    return {
      slug: slug,
      frontmatter: data,
      content: markdownIt.render(content)
    };
  }
}

module.exports = ContentModel;
