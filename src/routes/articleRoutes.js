const express = require('express');
const router = express.Router();
const Article = require('../models/Article');
const { summarizeArticle } = require('../services/summaryService');

// Create a new article
router.post('/', async (req, res) => {
  try {
    const article = new Article(req.body);
    await article.save();
    res.status(201).json({ message: 'Article created!', article });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Get all articles
router.get('/', async (req, res) => {
  try {
    const articles = await Article.find({ status: 'published' })
      .sort({ createdAt: -1 });
    res.json(articles);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get similar articles based on tags & subject using text search
// Get similar articles with similarity percentage using text search
router.get('/:id/similar', async (req, res) => {
  try {
    const article = await Article.findById(req.params.id);
    if (!article) return res.status(404).json({ error: 'Article not found' });

    const searchTerms = [article.subject, ...article.tags].filter(Boolean).join(' ');

    let similar = [];
    if (searchTerms) {
      const results = await Article.find(
        {
          $text: { $search: searchTerms },
          _id: { $ne: article._id },
          status: 'published'
        },
        { score: { $meta: 'textScore' } }
      )
        .sort({ score: { $meta: 'textScore' } })
        .limit(5)
        .lean();

      // Count how many search terms actually overlap (tags + subject)
      const myTerms = new Set([article.subject, ...article.tags].filter(Boolean).map(t => t.toLowerCase()));

      similar = results.map(r => {
        const theirTerms = new Set([r.subject, ...(r.tags || [])].filter(Boolean).map(t => t.toLowerCase()));
        const overlap = [...myTerms].filter(t => theirTerms.has(t)).length;
        const totalUnique = new Set([...myTerms, ...theirTerms]).size;
        const similarity = totalUnique > 0 ? Math.round((overlap / totalUnique) * 100) : 0;
        return {
          _id: r._id,
          title: r.title,
          slug: r.slug,
          subject: r.subject,
          tags: r.tags,
          similarity
        };
      })
      .filter(r => r.similarity >= 15)
      .sort((a, b) => b.similarity - a.similarity)
      .slice(0, 3);
    }

    res.json(similar);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
// Update article
router.put('/:id', async (req, res) => {
  try {
    const article = await Article.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!article) return res.status(404).json({ error: 'Article not found' });
    res.json({ message: 'Article updated!', article });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Delete article
router.delete('/:id', async (req, res) => {
  try {
    const article = await Article.findByIdAndDelete(req.params.id);
    if (!article) return res.status(404).json({ error: 'Article not found' });
    res.json({ message: 'Article deleted!' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get single article by slug
router.get('/:slug', async (req, res) => {
  try {
    const article = await Article.findOne({ slug: req.params.slug })
      .populate('author', 'name email');
    if (!article) return res.status(404).json({ error: 'Article not found' });
    res.json(article);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
// Generate summary for an article (extractive method)
router.post('/:id/summarize', async (req, res) => {
  try {
    const article = await Article.findById(req.params.id);
    if (!article) return res.status(404).json({ error: 'Article not found' });

    const result = summarizeArticle(article.content);

    article.summary = {
      short: result.short,
      keyPoints: result.keyPoints,
      generatedAt: new Date()
    };
    await article.save();

    res.json({ message: 'Summary generated', summary: article.summary });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
// Get single article by ID
router.get('/id/:id', async (req, res) => {
  try {
    const article = await Article.findById(req.params.id);
    if (!article) return res.status(404).json({ error: 'Article not found' });
    res.json(article);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;