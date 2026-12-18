export const roles = Object.freeze({unclassified:'Unclassified', question:'Question', proposal:'Proposal', observation:'Reported observation'});
const bounded = (value, max, name) => {
  if (typeof value !== 'string' || value.length > max) throw new RangeError(`${name} must be text of at most ${max} characters.`);
  return value.trim();
};
export function makeCards(text) {
  bounded(text, 24000, 'Input');
  const lines = text.split(/\r?\n/).map(s=>s.trim()).filter(Boolean);
  if (lines.length > 24) throw new RangeError('Use at most 24 statements, one per line.');
  return lines.map((line, i) => ({id:i+1, text:bounded(line,1000,'Statement'), role:'unclassified', context:''}));
}
export function annotate(cards, id, changes) {
  if (!cards.some(c=>c.id===id)) throw new RangeError('Statement not found.');
  if (!changes || Object.keys(changes).some(k=>!['role','context'].includes(k))) throw new RangeError('Change only role or context.');
  if ('role' in changes && !Object.hasOwn(roles, changes.role)) throw new RangeError('Unknown statement role.');
  const clean = {...changes};
  if ('context' in clean) clean.context = bounded(clean.context,800,'Context');
  return cards.map(c=>c.id===id ? {...c,...clean} : {...c});
}
export function summarize(cards) {
  const result = {total:cards.length,unclassified:0,question:0,proposal:0,observation:0,withoutContext:0};
  for (const c of cards) {
    if (!Object.hasOwn(roles,c.role)) throw new RangeError('Unknown statement role.');
    result[c.role]++; if (!c.context.trim()) result.withoutContext++;
  }
  return result;
}
export function selectCards(cards, filter = 'all') {
  if (filter === 'all') return cards.slice();
  if (!Object.hasOwn(roles,filter)) throw new RangeError('Unknown filter.');
  return cards.filter(c=>c.role===filter);
}
export function worksheet({title='',source='',cards}) {
  const t=bounded(title,200,'Title'), s=bounded(source,1000,'Source context');
  const indent = text => text.split(/\r?\n/).map(line=>`  ${line}`).join('\n');
  return ['AUTHORITY LENS — PERSONAL READING WORKSHEET',
    'Manual labels are reader judgments, not verified facts or RFC submission categories.',
    `Note title: ${t || '(not supplied)'}`, `Source / author / date context:\n${indent(s || '(not supplied)')}`,
    'An unanswered question is a valid contribution. No completeness or authority score is assigned.',
    '',...cards.flatMap(c=>[`${c.id}. ${roles[c.role]}`,indent(c.text),
      `Context / evidence note (unverified):\n${indent(c.context || '(not supplied)')}`, '']),
    `Statements: ${summarize(cards).total}; unclassified: ${summarize(cards).unclassified}.`,
    'Inspired by RFC 10 CONTENT. Official status UNKNOWN, Legacy; obsoleted by RFC 16.',
    'Source: https://www.rfc-editor.org/rfc/rfc10.txt'].join('\n');
}
