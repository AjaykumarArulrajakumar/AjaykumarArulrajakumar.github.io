// n8n Code node: "Prepare email log row" (Run once for all items)
// One webhook call = one lead, so exactly one template branch ran.
const branches = ["Email: Time management", "Email: Lack of focus", "Email: Overwhelm", "Email: Tool confusion", "Email: Unclassified"];
let tpl = null;
for (const n of branches) { if ($(n).isExecuted) { tpl = $(n).first().json; break; } }
const sent = $input.first().json;
return [{ json: {
  lead_id: tpl.lead_id,
  email: tpl.email,
  category: tpl.category,
  template_id: tpl.template_id,
  subject: tpl.subject,
  sent_at: new Date().toISOString(),
  status: sent.id ? 'sent' : 'failed',
  gmail_message_id: sent.id || '',
  error: sent.error ? (sent.error.message || JSON.stringify(sent.error)) : '',
}}];
