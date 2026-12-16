// n8n Code node: "Classify challenge" (Run once for all items)
// Keyword scoring. Phrases score 2, single words 1. Hinglish terms included.
const RULES = {
  time_management: [
    ['last minute', 2], ['no time', 2], ['time nahi', 2], ['manage time', 2], ['time management', 3],
    ['deadline', 1], ['deadlines', 1], ['late', 1], ['schedule', 1], ['timetable', 1], ['procrastinat', 1],
    ['postpone', 1], ['delay', 1], ['plan', 1], ['planning', 1], ['calendar', 1], ['time', 1],
  ],
  lack_of_focus: [
    ['social media', 2], ['can\'t concentrate', 2], ['cannot concentrate', 2], ['mind wanders', 2], ['dhyan nahi', 2],
    ['focus', 1], ['distract', 1], ['concentrat', 1], ['attention', 1], ['phone', 1], ['instagram', 1],
    ['reels', 1], ['youtube', 1], ['scroll', 1], ['dhyan', 1],
  ],
  overwhelm: [
    ['too much', 2], ['bahut zyada', 2], ['everything at once', 2], ['burn out', 2], ['burnout', 2], ['don\'t know where to start', 3],
    ['overwhelm', 1], ['stress', 1], ['anxious', 1], ['anxiety', 1], ['pressure', 1], ['exhaust', 1],
    ['backlog', 1], ['syllabus', 1], ['tension', 1], ['pile', 1],
  ],
  tool_confusion: [
    ['too many apps', 3], ['which app', 2], ['which tool', 2], ['how to use', 2], ['prompt', 1],
    ['tool', 1], ['tools', 1], ['app', 1], ['apps', 1], ['notion', 1], ['chatgpt', 1], ['gemini', 1],
    ['ai', 1], ['software', 1], ['setup', 1], ['confus', 1],
  ],
};
const PRIORITY = ['overwhelm', 'tool_confusion', 'lack_of_focus', 'time_management']; // tie-break order

const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const matchTerm = (text, term) => {
  // short words need whole-word match ("ai" must not match "again"); stems like "procrastinat" match prefixes
  const isStem = /(procrastinat|distract|concentrat|overwhelm|exhaust|confus)$/.test(term);
  const re = isStem ? new RegExp('\\b' + esc(term), 'i') : new RegExp('\\b' + esc(term) + '\\b', 'i');
  return re.test(text);
};

return $input.all().map((item) => {
  const text = (item.json.challenge_text || '').toLowerCase().replace(/[’']/g, '\'');
  const scores = {}; const hits = {};
  for (const [cat, terms] of Object.entries(RULES)) {
    scores[cat] = 0; hits[cat] = [];
    for (const [term, w] of terms) if (matchTerm(text, term)) { scores[cat] += w; hits[cat].push(term); }
  }
  const ranked = Object.keys(scores).sort((a, b) =>
    scores[b] - scores[a] || PRIORITY.indexOf(a) - PRIORITY.indexOf(b));
  const top = ranked[0], second = ranked[1];
  const total = Object.values(scores).reduce((a, b) => a + b, 0);
  let category = top, needs_review = false, reason = 'clear match';
  if (scores[top] === 0) { category = 'unclassified'; needs_review = true; reason = 'no keywords matched'; }
  else if (scores[top] === scores[second]) { needs_review = true; reason = `tie with ${second}`; }
  else if (scores[top] / total < 0.6) { needs_review = true; reason = `mixed, also ${second}`; }
  return { json: {
    ...item.json,
    category,
    secondary_category: scores[second] > 0 ? second : '',
    confidence: total ? +(scores[top] / total).toFixed(2) : 0,
    matched_keywords: category === 'unclassified' ? '' : hits[top].join(', '),
    needs_review,
    review_reason: reason,
  }};
});
