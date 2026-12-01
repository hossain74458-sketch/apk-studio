const { GH, H, r } = require('../lib.js');

exports.handler = async (e) => {
  const id = (e.queryStringParameters || {}).id || '';
  if (!/^[a-z0-9]+$/.test(id)) return r(400, { error: 'bad id' });
  const x = await fetch(`${GH}/repos/${process.env.GH_REPO}/releases/tags/job-${id}`, { headers: H() });
  if (x.status === 404) return r(200, { status: 'building' });
  if (!x.ok) return r(500, { error: 'status check hoyni' });
  const j = await x.json();
  const a = (j.assets || []).find((s) => s.name.endsWith('.apk'));
  return r(200, a ? { status: 'success', url: a.browser_download_url, log: j.body } : { status: 'failed', log: j.body });
};
