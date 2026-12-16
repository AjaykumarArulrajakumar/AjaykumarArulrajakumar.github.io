// n8n Code node: "Normalise & validate input" (Run once for all items)
const out = [];
for (const item of $input.all()) {
  const src = item.json.body ?? item.json;          // webhook puts form fields in body
  const clean = (v) => (v ?? '').toString().replace(/\s+/g, ' ').trim();
  const name = clean(src.name);
  const email = clean(src.email).toLowerCase();
  const yearRaw = clean(src.college_year ?? src.year);
  const challenge = clean(src.challenge ?? src.biggest_challenge).slice(0, 500);

  const yearMap = { '1': '1st year', '2': '2nd year', '3': '3rd year', '4': '4th year', '5': '5th year' };
  const digit = (yearRaw.match(/[1-5]/) || [])[0];
  const college_year = digit ? yearMap[digit] : (/pg|post|master|mba|m\.?tech/i.test(yearRaw) ? 'Postgraduate' : 'Not given');

  const errors = [];
  if (!name) errors.push('name missing');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) errors.push('email invalid');
  if (challenge.length < 3) errors.push('challenge missing');

  out.push({ json: {
    lead_id: 'L-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 6),
    submitted_at: new Date().toISOString(),
    name, first_name: name.split(' ')[0] || 'there', email, college_year,
    challenge_text: challenge,
    valid: errors.length === 0,
    validation_errors: errors.join('; '),
  }});
}
return out;
