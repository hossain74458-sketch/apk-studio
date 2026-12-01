const { r } = require('../lib.js');

// APK Appetize.io te chalate: Appetize nijei public release link theke APK ney
exports.handler = async (e) => {
  let b; try { b = JSON.parse(e.body); } catch { return r(400, { error: 'Bad request' }); }
  const token = process.env.APPETIZE_TOKEN || b.token;
  if (!token) return r(400, { error: 'Appetize API key dao (upore key box-e)' });
  if (!String(b.url || '').startsWith(`https://github.com/${process.env.GH_REPO}/releases/download/`)) return r(400, { error: 'Bad APK url' });
  const x = await fetch('https://api.appetize.io/v1/apps', { method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: 'Basic ' + Buffer.from(token + ':').toString('base64'), 'X-API-KEY': token },
    body: JSON.stringify({ url: b.url, platform: 'android' }) });
  const t = await x.json().catch(() => ({}));
  if (!t.publicKey) return r(500, { error: 'Appetize: ' + JSON.stringify(t).slice(0, 200) });
  return r(200, { embed: `https://appetize.io/embed/${t.publicKey}?device=pixel7&osVersion=13.0&scale=auto&autoplay=true` });
};
