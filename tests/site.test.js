const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');

for (const page of ['index.html', 'add-friend/index.html', 'privacy/index.html', 'docs/index.html', 'docs/developers/index.html']) {
  test(`${page} has core document metadata`, () => {
    const html = fs.readFileSync(page, 'utf8');
    assert.match(html, /<html lang="en">/);
    assert.match(html, /<meta name="viewport"/);
    assert.match(html, /<title>[^<]+<\/title>/);
    assert.doesNotMatch(html, /<script[^>]+src="https?:\/\//);
  });
}

test('download page loads its resolver from the clean URL', () => {
  const html = fs.readFileSync('download/index.html', 'utf8');
  assert.match(html, /<script src="\/download\/resolver\.js"><\/script>/);
});

test('homepage describes direct and relay-assisted connectivity accurately', () => {
  const html = fs.readFileSync('index.html', 'utf8');
  assert.match(html, /Peers connect directly when possible, with encrypted relay-assisted connections/);
  assert.match(html, /Application traffic can pass through a Harbor relay/);
  assert.match(html, /WebRTC media may use a separately configured TURN service/);
  assert.doesNotMatch(html, /private peer-to-peer|without a platform in the middle|no servers|decentralized/i);
});

test('contact invite paths rewrite to the clean handoff page', () => {
  const config = JSON.parse(fs.readFileSync('vercel.json', 'utf8'));
  assert.deepEqual(config.rewrites, [
    { source: '/add-friend/v1/:contact', destination: '/add-friend' },
    { source: '/add-friend/:contact', destination: '/add-friend' }
  ]);
});
