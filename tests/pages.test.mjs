import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir, access } from 'node:fs/promises';

test('all articles have prerendered content, metadata and related navigation', async () => {
  const files = await readdir('_articles');
  for (const file of files.filter(name => name.endsWith('.md'))) {
    const slug = file.replace(/\.md$/, '');
    const html = await readFile(`dist/${slug}/index.html`, 'utf8');
    assert.match(html, /class="prose"><p>/);
    assert.match(html, /<h1>[^<]+<\/h1>/);
    assert.ok(html.includes(`href="https://alejandrosanchezacosta.com/blog/${slug}/"`));
    assert.match(html, /name="description" content="[^"]+"/);
    assert.match(html, /Another problem\. Another perspective\./);
    assert.ok(!html.includes('---\ntitle:'));
  }
});

test('home links and assets resolve under the project base path', async () => {
  const html = await readFile('dist/index.html', 'utf8');
  const internal = [...html.matchAll(/(?:href|src)="(\/blog\/[^"#]*)"/g)].map(match => match[1]);
  assert.ok(internal.length > 3);
  for (const url of internal) {
    const path = url.slice('/blog/'.length);
    await access(`dist/${path.endsWith('/') || !path ? `${path}index.html` : path}`);
  }
  assert.match(html, /aria-pressed="true"/);
  assert.match(html, /Ideas, not announcements\./);
  assert.match(html, /href="\/opensource\/"/);
});

test('unknown routes have a real recovery page', async () => {
  const html = await readFile('dist/404.html', 'utf8');
  assert.match(html, /This path ends here\./);
  assert.match(html, /Back to the writing/);
});

test('practical solutions name verified tools without promising unsupported automation', async () => {
  const cases = [
    ['your-commit-message-should-describe-the-diff-not-your-memory', 'https://github.com/asancheza/git-friendly', 'this tool does not rewrite history'],
    ['a-successful-http-request-does-not-mean-your-logs-are-safe', 'https://github.com/asancheza/kube-hec', 'Restart still replays retained batches and may duplicate events'],
    ['the-most-dangerous-kubernetes-command-is-the-one-in-the-wrong-context', 'https://github.com/asancheza/kube-commander', 'It does not replace Kubernetes authorization'],
    ['your-cluster-is-healthy-your-users-are-still-waiting', 'https://github.com/asancheza/kubegraph', 'It does not trace requests'],
    ['more-agents-do-not-automatically-mean-less-work', 'https://github.com/asancheza/agent-harbor', 'five-minute auto-sleep'],
    ['the-hardest-part-of-cloud-cleanup', 'https://github.com/asancheza/cloudtidy', 'CloudTidy does not delete cloud resources'],
  ];
  for (const [slug, link, limitation] of cases) {
    const html = await readFile(`dist/${slug}/index.html`, 'utf8');
    assert.ok(html.includes(`href="${link}"`));
    assert.ok(html.includes(limitation));
  }
});
