function summarizeArticle(content) {
  // Split into sentences
  const sentences = content
    .split(/(?<=[.!?])\s+/)
    .map(s => s.trim())
    .filter(s => s.length > 0);

  // Short summary = first 2 sentences
  const short = sentences.slice(0, 2).join(' ');

  // Key points = next 3 sentences, trimmed to look like points
  const keyPoints = sentences.slice(2, 5).map(s => {
    return s.length > 80 ? s.substring(0, 80).trim() + '…' : s;
  });

  return {
    short: short || content.substring(0, 150) + '…',
    keyPoints: keyPoints.length > 0 ? keyPoints : ['No additional key points extracted.']
  };
}

module.exports = { summarizeArticle };