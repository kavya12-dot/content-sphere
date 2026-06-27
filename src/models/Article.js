const mongoose = require('mongoose');

const articleSchema = new mongoose.Schema({
  title: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  content: { type: String, required: true },
  author: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: false },
  tags: [{ type: String }],
  subject: { type: String },
  status: { type: String, enum: ['draft', 'published', 'archived'], default: 'draft' },
  summary: {
    short: { type: String },
    keyPoints: [{ type: String }],
    generatedAt: { type: Date }
  },
  similarArticles: [{
    articleId: { type: mongoose.Schema.Types.ObjectId, ref: 'Article' },
    score: { type: Number }
  }],
  views: { type: Number, default: 0 },
  likes: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  readTime: { type: Number, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model('Article', articleSchema);