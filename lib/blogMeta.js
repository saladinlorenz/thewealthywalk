// Blog metadata shared by routes and the sitemap generator.
const en = require("../locales/en");

const articles = (en.blog && en.blog.articles) || [];
const publishedArticles = articles.filter(a => a.published !== false);
const blogSlugs = publishedArticles.map(a => a.slug);
const blogDates = {};
publishedArticles.forEach(a => { blogDates[a.slug] = a.date || ""; });

module.exports = { articles, publishedArticles, blogSlugs, blogDates };
