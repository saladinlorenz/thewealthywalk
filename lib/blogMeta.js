// Blog metadata shared by routes and the sitemap generator.
const en = require("../locales/en");

const articles = (en.blog && en.blog.articles) || [];
const blogSlugs = articles.map(a => a.slug);
const blogDates = {};
articles.forEach(a => { blogDates[a.slug] = a.date || ""; });

module.exports = { articles, blogSlugs, blogDates };
