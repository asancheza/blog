# Engineering from the problem outward

A collection of English-language articles about the operational problems behind engineering work: what breaks, why it matters, and how to reason about a better approach.

These are illustrative articles, not reports of real deployments. They contain no internal project details, product pitches, or claims of measured results. Each includes a practical tool-assisted approach based on publicly documented capabilities, with explicit limitations and source links.

## Articles

| Article | The problem |
| --- | --- |
| [Your terminal remembers the directory, not the task.](_articles/your-terminal-remembers-the-directory-not-the-task.md) | Agent terminals need explicit context and artifact handoffs. |
| [Your dashboards have metrics. Your team still has questions.](_articles/your-dashboards-have-metrics-your-team-still-has-questions.md) | Monitoring views need a testable workload-specific question. |
| [Missing metrics are not zero usage.](_articles/missing-metrics-are-not-zero-usage.md) | Unknown and stale measurements must not masquerade as zero. |
| [A dashboard you cannot share becomes another silo.](_articles/a-dashboard-you-cannot-share-becomes-another-silo.md) | Screenshots do not transfer reproducible query definitions. |
| [A memory spike is a symptom, not a diagnosis.](_articles/a-memory-spike-is-a-symptom-not-a-diagnosis.md) | Capacity changes need more evidence than one memory chart. |
| [Your commit message should describe the diff, not your memory.](_articles/your-commit-message-should-describe-the-diff-not-your-memory.md) | Commit descriptions can drift from the staged changes as the work evolves. |
| [A successful HTTP request does not mean your logs are safe.](_articles/a-successful-http-request-does-not-mean-your-logs-are-safe.md) | Log delivery needs a clear acceptance, acknowledgement, and recovery contract. |
| [The most dangerous Kubernetes command is the one in the wrong context.](_articles/the-most-dangerous-kubernetes-command-is-the-one-in-the-wrong-context.md) | Valid commands can still target the wrong cluster or namespace. |
| [Your cluster is healthy. Your users are still waiting.](_articles/your-cluster-is-healthy-your-users-are-still-waiting.md) | Infrastructure health signals do not explain application failures. |
| [More agents do not automatically mean less work.](_articles/more-agents-do-not-automatically-mean-less-work.md) | Parallel execution can create more coordination overhead than it removes. |
| [The hardest part of cloud cleanup is deciding what is safe to delete.](_articles/the-hardest-part-of-cloud-cleanup.md) | Apparently unused resources may still carry operational dependencies. |

## Editorial approach

Start with a concrete failure or source of friction. Explain its consequences before discussing a solution. Then show a practical workflow with a relevant tool, distinguish the public demo from live operation, and state what the tool does not solve. Make tradeoffs explicit and describe how to evaluate an improvement.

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
