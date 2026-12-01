const { GH, H, r } = require('../lib.js');
const MAX = 4.5 * 1024 * 1024; // Netlify function body limit ~6MB (base64 er por)

exports.handler = async (e) => {
  if (e.httpMethod !== 'POST') return r(405, { error: 'POST only' });
  let b; try { b = JSON.parse(e.body); } catch { return r(400, { error: 'Bad request' }); }
  if (process.env.SITE_PASSWORD && b.password !== process.env.SITE_PASSWORD) return r(401, { error: 'Password thik na' });
  const buf = Buffer.from(b.file || '', 'base64');
  if (buf.length < 100 || buf.length > MAX || buf.slice(0, 2).toString() !== 'PK') return r(400, { error: 'Valid ZIP dao (max 4.5MB)' });
  const id = Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  const name = (b.name || 'My App').replace(/[^\w \-]/g, '').slice(0, 30) || 'My App';
  let pkg = String(b.pkg || 'com.example.app').toLowerCase();
  if (!/^[a-z][a-z0-9_]*(\.[a-z][a-z0-9_]*)+$/.test(pkg)) pkg = 'com.example.app';
  const repo = process.env.GH_REPO;
  let x = await fetch(`${GH}/repos/${repo}/contents/jobs/${id}.zip`, { method: 'PUT', headers: H(),
    body: JSON.stringify({ message: 'upload ' + id, content: buf.toString('base64'), branch: 'uploads' }) });
  if (!x.ok) return r(500, { error: 'GitHub upload hoyni: ' + (await x.text()).slice(0, 160) });
  x = await fetch(`${GH}/repos/${repo}/actions/workflows/build.yml/dispatches`, { method: 'POST', headers: H(),
    body: JSON.stringify({ ref: 'main', inputs: { id, name, pkg } }) });
  if (!x.ok) return r(500, { error: 'Build start hoyni: ' + (await x.text()).slice(0, 160) });
  return r(200, { id });
};
