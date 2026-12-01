exports.GH = 'https://api.github.com';
exports.H = () => ({
  Authorization: 'Bearer ' + process.env.GH_TOKEN,
  Accept: 'application/vnd.github+json',
  'X-GitHub-Api-Version': '2022-11-28',
  'User-Agent': 'apk-studio'
});
exports.r = (s, o) => ({ statusCode: s, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(o) });
