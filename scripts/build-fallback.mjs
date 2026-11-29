import { readFile, writeFile } from 'node:fs/promises';

// The lesson registrations are plain data at the top of app.js. Evaluate only that
// data section to produce a static, readable catalog for browsers with JS disabled.
const source = await readFile(new URL('../app.js', import.meta.url), 'utf8');
const { teachingNotes } = await import('../lesson-content.mjs');
const { diagramFor } = await import('../topic-diagrams.mjs');
const dataSection = source.split('const flows=')[0].replace(/^import[^\n]*\n/gm, '');
const lessons = new Function('teachingNotes', 'diagramFor', `${dataSection}\nreturn lessons;`)(teachingNotes, diagramFor);
for (const lesson of lessons) { lesson.depth = teachingNotes[lesson.title]; lesson.diagram = diagramFor(lesson); }
if (lessons.some((lesson) => !lesson.depth)) throw new Error('A lesson is missing its authored notes.');
if (lessons.some((lesson) => !lesson.diagram || lesson.diagram.stages.length !== 4)) throw new Error('A lesson is missing its topic diagram.');
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[c]));
const groups = new Map();
for (const lesson of lessons) {
  if (!groups.has(lesson.path)) groups.set(lesson.path, []);
  groups.get(lesson.path).push(lesson);
}
const pathNames = new Map([
  ['framework','P–R–O–M–P–T'],['foundations','Foundations'],['structure','Structure & hierarchy'],['techniques','Core techniques'],['writing','Writing & specification'],['examples','Examples & demonstrations'],['output','Output control'],['reasoning','Planning & iteration'],['grounding','Grounding & retrieval'],['patterns','Common task patterns'],['multimodal','Multimodal prompting'],['tools','Tools & agents'],['parameters','Model settings'],['evaluation','Evaluation & testing'],['safety','Reliability & safety'],['advanced','Advanced approaches'],['reference','Reference materials']
]);
let body = '<section class="no-script"><h2>Complete lesson catalog (JavaScript is off)</h2><p>This static version keeps the core textbook available without interactive controls. P–R–O–M–P–T is a practical organizing aid, not a universal standard or a guarantee. Prompts cannot guarantee correctness, safety, fairness, or repeatability; evaluate outputs against evidence and task criteria.</p><nav aria-label="Static lesson paths"><ul>';
for (const [path, name] of pathNames) if (groups.has(path)) body += `<li><a href="#fallback-${esc(path)}">${esc(name)}</a></li>`;
body += '</ul></nav>';
for (const [path, name] of pathNames) {
  const entries = groups.get(path) || [];
  if (!entries.length) continue;
  body += `<section id="fallback-${esc(path)}"><h2>${esc(name)}</h2>`;
  for (const l of entries) body += `<article><h3>${esc(l.title)}</h3><p><b>What it is:</b> ${esc(l.definition)}</p><p><b>Why and when it matters:</b> ${esc(l.why)}</p><p><b>In practice:</b> ${esc(l.depth)}</p><details><summary>Diagram text equivalent: ${esc(l.diagram.title)}</summary><ol>${l.diagram.stages.map((stage) => `<li><b>${esc(stage.label)}:</b> ${esc(stage.detail)}</li>`).join('')}</ol></details><div class="fallback-examples"><p><b>Weak:</b> ${esc(l.weak)}</p><p><b>Stronger:</b> ${esc(l.strong)}</p></div><p><b>Tradeoffs and failure cases:</b> ${esc(l.tradeoff)}</p><p><b>Practice:</b> ${esc(l.exercise)}</p><p><b>Related:</b> ${esc(l.related)}</p></article>`;
  body += '</section>';
}
body += '<h2>Quick-start and reference</h2><p>State the task and audience; provide relevant context; specify format and acceptance criteria; mark untrusted data and fallback behavior; try normal, edge, and adversarial cases; revise based on observed failures. Check cited evidence and source dates. Keep sensitive data to a minimum and use qualified human review for high-impact decisions.</p></section>';
const htmlPath = new URL('../index.html', import.meta.url);
let html = await readFile(htmlPath, 'utf8');
html = html.replace(/<noscript>[\s\S]*?<\/noscript>/, `<noscript>${body}</noscript>`);
await writeFile(htmlPath, html);
console.log(`Generated static fallback for ${lessons.length} lessons.`);
