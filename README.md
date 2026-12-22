# Engineering from the problem outward

A collection of English-language articles about the operational problems behind engineering work: what breaks, why it matters, and how to reason about a better approach.

These are illustrative articles, not reports of real deployments. They contain no internal project details, product pitches, or claims of measured results. Technical walkthroughs use publicly documented capabilities, with explicit limitations and source links. Developer mindset articles focus on concrete working habits without forced product recommendations.

## Articles

| Article | The problem |
| --- | --- |
| [Being a developer in 2027: what's still worth getting good at?](_articles/being-a-developer-in-2027.md) | Reviewing and maintaining AI-assisted changes still requires independent checks and system knowledge. |
| [Your CronJob exists. Did the backup actually work?](_articles/your-cronjob-exists-did-the-backup-actually-work.md) | Schedule configuration doesn't establish execution success or recoverability. |
| [Scan the image you deploy, not the tag you remember.](_articles/scan-the-image-you-deploy-not-the-tag-you-remember.md) | Scan evidence needs an artifact digest, platform, and declared inventory scope. |
| [What should fail your vulnerability check?](_articles/what-should-fail-your-vulnerability-check.md) | Findings, partial coverage, and execution errors need different CI handling. |
| [Does this need an operator, or just a Helm chart?](_articles/does-this-need-an-operator-or-just-a-helm-chart.md) | Lifecycle behavior should justify the cost of a new controller and API. |
| [Your first operator should survive its second reconcile.](_articles/your-first-operator-should-survive-its-second-reconcile.md) | A WebApp design exercise covering idempotency, ownership, drift, and readiness. |
| [Deleting a tenant is part of your operator API.](_articles/deleting-a-tenant-is-part-of-your-operator-api.md) | Tenant offboarding needs explicit ownership, retention, and retry-safe cleanup. |
| [An SBOM is an inventory, not a clean bill of health.](_articles/an-sbom-is-an-inventory-not-a-clean-bill-of-health.md) | Artifact identity and scanner coverage determine what an advisory lookup can establish. |
| [Why two vulnerability scanners disagree.](_articles/why-two-vulnerability-scanners-disagree.md) | Advisory provenance, distro versions, backports, and freshness explain differing results. |
| [Three agent terminals, three versions of the plan.](_articles/your-terminal-remembers-the-directory-not-the-task.md) | Agent terminals need explicit context and artifact handoffs. |
| [Which graph answers the question?](_articles/your-dashboards-have-metrics-your-team-still-has-questions.md) | Monitoring views need a testable workload-specific question. |
| [An empty chart isn't a measurement of zero.](_articles/missing-metrics-are-not-zero-usage.md) | Unknown and stale measurements must not masquerade as zero. |
| [Sharing a dashboard takes more than a screenshot.](_articles/a-dashboard-you-cannot-share-becomes-another-silo.md) | Screenshots do not transfer reproducible query definitions. |
| [Before raising a pod's memory limit.](_articles/a-memory-spike-is-a-symptom-not-a-diagnosis.md) | Capacity changes need more evidence than one memory chart. |
| [The commit changed. Did the message?](_articles/your-commit-message-should-describe-the-diff-not-your-memory.md) | Commit descriptions can drift from the staged changes as the work evolves. |
| [What happens to your logs when Splunk stops accepting them?](_articles/a-successful-http-request-does-not-mean-your-logs-are-safe.md) | Log delivery needs a clear acceptance, acknowledgement, and recovery contract. |
| [Check the cluster before the command.](_articles/the-most-dangerous-kubernetes-command-is-the-one-in-the-wrong-context.md) | Valid commands can still target the wrong cluster or namespace. |
| [Ready pods, slow requests.](_articles/your-cluster-is-healthy-your-users-are-still-waiting.md) | Infrastructure health signals do not explain application failures. |
| [The coordination work doesn't disappear when you add agents.](_articles/more-agents-do-not-automatically-mean-less-work.md) | Parallel execution can create more coordination overhead than it removes. |
| [That unattached disk might still be somebody's recovery plan.](_articles/the-hardest-part-of-cloud-cleanup.md) | Apparently unused resources may still carry operational dependencies. |

## Editorial approach

Start with a concrete failure or source of friction. Explain its consequences before discussing a solution. Then show a practical workflow with a relevant tool, distinguish the public demo from live operation, and state what the tool does not solve. Make tradeoffs explicit and describe how to evaluate an improvement.

Use plain language and specific technical details. Vary the structure to suit the subject; avoid repeated slogans, stock conclusions, and a fixed section template. For tool walkthroughs, keep website and source links in the final paragraph. Do not force tool recommendations into mindset essays or present career advice as an employment guarantee. Keep published URL slugs stable when revising titles.

For projects still in development, distinguish illustrative API designs from released functionality. Cite authoritative references rather than inventing project URLs or installation commands.

Keep examples generic. Do not publish customer information, credentials, internal topology, incident details, or confidential code. Do not invent performance numbers or portray hypothetical scenarios as personal experience.

## Publishing

The site uses React and Vite, with a dark, restrained visual style inspired by Kube Commander's landing page and Linear. Topic filters run in React; articles are rendered from Markdown.

Every route is prerendered during the build, then hydrated in the browser. Article links work directly on GitHub Pages, including on refresh, and their content and metadata are available without JavaScript.

Live site: <https://alejandrosanchezacosta.com/blog/>

The custom domain belongs to the account's main Pages site, `asancheza.github.io`. This project inherits that domain and uses Vite's `/blog/` base path. Do not add a `CNAME` file to this repository or change the main site's DNS.

Add new English-language Markdown articles to `_articles/` with `title` and `description` front matter. The home page lists them automatically. Topic assignments live in `src/articles.js`. Keep internal site links under `/blog/`.

Source lives on `main`. The compiled site is published to `gh-pages`, with Pages configured to serve that branch's root. `.nojekyll` prevents Jekyll from processing the React build. Publishing does not require permission to create GitHub Actions workflows.

## Development

Use Node.js 22 or later.

```sh
npm ci
npm run dev
```

Open the development URL at `/blog/`.

```sh
npm run build
npm test
npm run preview
```

To publish, authenticate `gh` as `asancheza` in its credential store, then run:

```sh
npm run deploy
```

This builds and checks the site, publishes only `dist/` to `gh-pages`, and configures Pages. It uses a temporary checkout and never switches your source branch or force-pushes. Push source changes to `main` separately. The deployment script deliberately uses the personal `gh` credential store rather than an environment token for another account.

The build creates the home page, an HTML page for each article, and a recovery page in `dist/`. The design includes original CSS diagrams, responsive layouts, keyboard focus states, and reduced-motion support. The stylesheet requests Inter from Google Fonts, with system fonts as a fallback.
