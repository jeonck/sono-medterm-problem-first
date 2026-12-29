// 단원 데이터 점검: node tools/check.js
const fs = require('fs'), path = require('path'), vm = require('vm');
const ctx = { window: {} }; vm.createContext(ctx);
for (const f of ['units-a.js','units-b.js','units-c.js','units-d.js'])
  vm.runInContext(fs.readFileSync(path.join(__dirname, '..', 'js', f), 'utf8'), ctx, { filename: f });
const U = ctx.window.UNITS; let err = 0, steps = 0, quiz = 0, parts = new Set(), terms = 0;
const pos = [0,0,0,0];
const fail = (u, m) => { err++; console.log('ERR', u.id, m); };
const ids = new Set();
U.forEach((u, i) => {
  if (ids.has(u.id)) fail(u, 'dup id'); ids.add(u.id);
  if (u.no !== i + 1) fail(u, 'no order');
  for (const k of ['title','en','topic','guess','solve','sono']) if (!u[k]) fail(u, 'missing ' + k);
  if (!u.problem || !u.problem.title || !u.problem.scene || !u.problem.mission) fail(u, 'problem');
  if (u.steps.length < 3) fail(u, 'few steps');
  u.steps.forEach((s, j) => ['q','hint','title','body'].forEach(k => { if (!s[k]) fail(u, 'step ' + j + ' ' + k); }));
  u.quiz.forEach((q, j) => {
    if (q.o.length !== 4) fail(u, 'quiz ' + j + ' options');
    if (!(q.a >= 0 && q.a < q.o.length)) fail(u, 'quiz ' + j + ' answer');
    if (new Set(q.o).size !== q.o.length) fail(u, 'quiz ' + j + ' dup option');
    if (!q.e) fail(u, 'quiz ' + j + ' explanation');
  });
  u.terms.forEach(t => { if (t.length !== 3) fail(u, 'term shape ' + t[0]); });
  (u.parts || []).forEach(p => { if (p.length !== 4 || !p[0] || !p[1] || !p[2]) fail(u, 'part shape ' + p[0]); parts.add(p[0]); });
  steps += u.steps.length; quiz += u.quiz.length; terms += u.terms.length;
});
console.log(`units ${U.length}, steps ${steps}, quiz ${quiz}, terms ${terms}, unique parts ${parts.size}, errors ${err}`);
process.exit(err ? 1 : 0);
