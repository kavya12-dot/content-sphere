const mongoose = require('mongoose');

const plagiarismReportSchema = new mongoose.Schema({
  checkedArticle: { type: mongoose.Schema.Types.ObjectId, ref: 'Article', required: true },
  checkedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  results: [{
    matchedArticle: { type: mongoose.Schema.Types.ObjectId, ref: 'Article' },
    matchScore: { type: Number },
    matchedSegments: [{
      original: { type: String },
      matched: { type: String },
      similarity: { type: Number }
    }]
  }],
  overallScore: { type: Number, default: 0 },
  status: { type: String, enum: ['clean', 'suspicious', 'flagged'], default: 'clean' }
}, { timestamps: true });

module.exports = mongoose.model('PlagiarismReport', plagiarismReportSchema);