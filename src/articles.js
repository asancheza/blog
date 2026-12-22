import { parse } from 'yaml';

const sources = import.meta.glob('../_articles/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
});

const topics = {
  'being-a-developer-in-2027': 'Developer mindset',
  'your-cronjob-exists-did-the-backup-actually-work': 'Kubernetes operators',
  'scan-the-image-you-deploy-not-the-tag-you-remember': 'Software supply chain',
  'what-should-fail-your-vulnerability-check': 'Software supply chain',
  'does-this-need-an-operator-or-just-a-helm-chart': 'Kubernetes operators',
  'your-first-operator-should-survive-its-second-reconcile': 'Kubernetes operators',
  'deleting-a-tenant-is-part-of-your-operator-api': 'Kubernetes operators',
  'an-sbom-is-an-inventory-not-a-clean-bill-of-health': 'Software supply chain',
  'why-two-vulnerability-scanners-disagree': 'Software supply chain',
  'your-terminal-remembers-the-directory-not-the-task': 'Agent workflows',
  'your-dashboards-have-metrics-your-team-still-has-questions': 'Infrastructure',
  'missing-metrics-are-not-zero-usage': 'Infrastructure',
  'a-dashboard-you-cannot-share-becomes-another-silo': 'Infrastructure',
  'a-memory-spike-is-a-symptom-not-a-diagnosis': 'Infrastructure',
  'your-commit-message-should-describe-the-diff-not-your-memory': 'Developer workflow',
  'a-successful-http-request-does-not-mean-your-logs-are-safe': 'Log pipelines',
  'the-most-dangerous-kubernetes-command-is-the-one-in-the-wrong-context': 'Infrastructure',
  'your-cluster-is-healthy-your-users-are-still-waiting': 'Infrastructure',
  'more-agents-do-not-automatically-mean-less-work': 'Agent workflows',
  'the-hardest-part-of-cloud-cleanup': 'Cloud operations',
};

export const articles = Object.entries(sources).map(([path, source]) => {
  const slug = path.split('/').pop().replace(/\.md$/, '');
  const match = source.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!match) throw new Error(`Missing front matter: ${path}`);
  const metadata = parse(match[1]);
  if (typeof metadata.title !== 'string' || typeof metadata.description !== 'string') {
    throw new Error(`Article requires a title and description: ${path}`);
  }
  return {
    slug,
    title: metadata.title,
    description: metadata.description,
    body: match[2],
    topic: topics[slug] ?? 'Engineering',
    minutes: Math.max(1, Math.ceil(match[2].split(/\s+/).length / 200)),
    url: `/blog/${slug}/`,
  };
}).sort((a, b) => a.slug.localeCompare(b.slug));

export const featured = articles.find(article => article.slug === 'your-cluster-is-healthy-your-users-are-still-waiting') ?? articles[0];
