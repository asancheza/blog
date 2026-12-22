import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir, access } from 'node:fs/promises';
import { spawnSync } from 'node:child_process';

test('all articles have prerendered content, metadata and related navigation', async () => {
  const files = await readdir('_articles');
  for (const file of files.filter(name => name.endsWith('.md'))) {
    const slug = file.replace(/\.md$/, '');
    const html = await readFile(`dist/${slug}/index.html`, 'utf8');
    assert.match(html, /class="prose"><p>/);
    assert.match(html, /<h1>[^<]+<\/h1>/);
    assert.ok(html.includes(`href="https://alejandrosanchezacosta.com/blog/${slug}/"`));
    assert.match(html, /name="description" content="[^"]+"/);
    assert.match(html, /id="related-heading"/);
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
  assert.match(html, /id="writing-heading"/);
  assert.match(html, /href="\/opensource\/"/);
});

test('unknown routes have a real recovery page', async () => {
  const html = await readFile('dist/404.html', 'utf8');
  assert.match(html, /This path ends here\./);
  assert.match(html, /Back to the writing/);
});

test('published Bash gate preserves scanner outcomes under errexit', async () => {
  const article = await readFile('_articles/what-should-fail-your-vulnerability-check.md', 'utf8');
  const example = article.match(/```bash\n([\s\S]*?)```/)?.[1];
  assert.ok(example);
  const script = example
    .replace('./target/release/dockscan', 'scan_fixture')
    .replace('> scan.json', '> /dev/null');
  for (const status of [0, 1, 2, 3, 9]) {
    const result = spawnSync('bash', ['-c', `scan_fixture() { return "$FIXTURE_STATUS"; }\n${script}`], {
      env: { ...process.env, FIXTURE_STATUS: String(status) },
      encoding: 'utf8',
    });
    assert.equal(result.error, undefined);
    assert.equal(result.status, status, result.stderr);
    assert.ok((result.stdout + result.stderr).trim());
  }
});

test('articles keep the relevant tool and end with website and source links', async () => {
  const cases = [
    ['your-cronjob-exists-did-the-backup-actually-work', 'kubeop'],
    ['does-this-need-an-operator-or-just-a-helm-chart', 'kubeop'],
    ['scan-the-image-you-deploy-not-the-tag-you-remember', 'dockscan'],
    ['what-should-fail-your-vulnerability-check', 'dockscan'],
    ['an-sbom-is-an-inventory-not-a-clean-bill-of-health', 'dockscan'],
    ['why-two-vulnerability-scanners-disagree', 'dockscan'],
    ['your-first-operator-should-survive-its-second-reconcile', 'kubeop'],
    ['deleting-a-tenant-is-part-of-your-operator-api', 'kubeop'],
    ['your-terminal-remembers-the-directory-not-the-task', 'agentdeck'],
    ['your-dashboards-have-metrics-your-team-still-has-questions', 'kubegraph'],
    ['missing-metrics-are-not-zero-usage', 'kubegraph'],
    ['a-dashboard-you-cannot-share-becomes-another-silo', 'kubegraph'],
    ['a-memory-spike-is-a-symptom-not-a-diagnosis', 'kubegraph'],
    ['your-commit-message-should-describe-the-diff-not-your-memory', 'git-friendly'],
    ['a-successful-http-request-does-not-mean-your-logs-are-safe', 'kube-hec'],
    ['the-most-dangerous-kubernetes-command-is-the-one-in-the-wrong-context', 'kube-commander'],
    ['your-cluster-is-healthy-your-users-are-still-waiting', 'kubegraph'],
    ['more-agents-do-not-automatically-mean-less-work', 'agent-harbor'],
    ['the-hardest-part-of-cloud-cleanup', 'cloudtidy'],
  ];
  for (const [slug, tool] of cases) {
    const html = await readFile(`dist/${slug}/index.html`, 'utf8');
    const prose = html.match(/<div class="prose">([\s\S]*?)<\/div>/)?.[1];
    assert.ok(prose, slug);
    const finalParagraph = [...prose.matchAll(/<p>([\s\S]*?)<\/p>/g)].at(-1)?.[1];
    assert.ok(finalParagraph, slug);
    assert.ok(finalParagraph.includes(`href="https://github.com/asancheza/${tool}"`), slug);
    assert.ok(finalParagraph.includes(`href="https://alejandrosanchezacosta.com/${tool}/`), slug);
  }
});
