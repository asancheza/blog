# Engineering from the problem outward

A collection of English-language articles about the operational problems behind engineering work: what breaks, why it matters, and how to reason about a better approach.

These are illustrative articles, not reports of real deployments. They contain no internal project details, product pitches, or claims of measured results.

## Articles

| Article | The problem |
| --- | --- |
| [Your cluster is healthy. Your users are still waiting.](_articles/your-cluster-is-healthy-your-users-are-still-waiting.md) | Infrastructure health signals do not explain application failures. |
| [More agents do not automatically mean less work.](_articles/more-agents-do-not-automatically-mean-less-work.md) | Parallel execution can create more coordination overhead than it removes. |
| [The hardest part of cloud cleanup is deciding what is safe to delete.](_articles/the-hardest-part-of-cloud-cleanup.md) | Apparently unused resources may still carry operational dependencies. |

## Editorial approach

Start with a concrete failure or source of friction. Explain its consequences before discussing a solution. Make tradeoffs explicit and describe how to evaluate an improvement.

Keep examples generic. Do not publish customer information, credentials, internal topology, incident details, or confidential code. Do not invent performance numbers or portray hypothetical scenarios as personal experience.

## Publishing

The site uses GitHub Pages' built-in Jekyll build. Pages must deploy from the root of the `main` branch.

Live site: <https://alejandrosanchezacosta.com/blog/>

The custom domain belongs to the account's main Pages site, `asancheza.github.io`. This project inherits that domain and uses `baseurl: /blog`. Do not add a `CNAME` file to this repository or change the main site's DNS.

Add new English-language Markdown articles to `_articles/` with `title` and `description` front matter. The home page lists them automatically. Use `relative_url` for site links and assets so they retain the `/blog` prefix.

No JavaScript framework or custom build workflow is required. GitHub Pages builds and publishes updates after a push to `main`.
