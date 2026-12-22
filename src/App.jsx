import React, { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import { articles, featured } from './articles.js';

const categories = ['All writing', 'Infrastructure', 'Kubernetes operators', 'Software supply chain', 'Log pipelines', 'Agent workflows', 'Cloud operations', 'Developer workflow', 'Developer mindset'];

function Arrow() {
  return <span aria-hidden="true">{'\u2197'}</span>;
}

function Artwork({ topic, large = false }) {
  return (
    <div className={`artwork ${large ? 'artwork-large' : ''}`} data-topic={topic} aria-hidden="true">
      <div className="art-grid" />
      {topic === 'Developer mindset' ? (
        <div className="system-map">
          <span className="map-label">BEFORE APPROVING THE CHANGE</span>
          <div className="map-flow">
            <span className="node"><i />Read</span><b />
            <span className="node"><i />Question</span><b />
            <span className="node node-alert"><i />Verify</span>
          </div>
          <div className="signal"><span className="signal-dot" />What evidence would change your mind?</div>
        </div>
      ) : topic === 'Kubernetes operators' ? (
        <div className="system-map">
          <span className="map-label">RECONCILIATION LOOP</span>
          <div className="map-flow">
            <span className="node"><i />Observe</span><b />
            <span className="node"><i />Compare</span><b />
            <span className="node node-alert"><i />Converge</span>
          </div>
          <div className="signal"><span className="signal-dot" />The next reconcile must be safe too.</div>
        </div>
      ) : topic === 'Software supply chain' ? (
        <div className="system-map">
          <span className="map-label">SCANNING EVIDENCE</span>
          <div className="map-flow">
            <span className="node"><i />Inventory</span><b />
            <span className="node"><i />Advisories</span><b />
            <span className="node node-alert"><i />Review</span>
          </div>
          <div className="signal"><span className="signal-dot" />Check identity, coverage, and freshness.</div>
        </div>
      ) : topic === 'Developer workflow' ? (
        <div className="system-map">
          <span className="map-label">THE DIFF IS THE SOURCE OF TRUTH</span>
          <div className="map-flow">
            <span className="node"><i />Staged diff</span><b />
            <span className="node"><i />Proposal</span><b />
            <span className="node node-alert"><i />Review</span>
          </div>
          <div className="signal"><span className="signal-dot" />Your changes. Your decision to commit.</div>
        </div>
      ) : topic === 'Log pipelines' ? (
        <div className="system-map">
          <span className="map-label">ACCEPTED IS NOT THE WHOLE STORY</span>
          <div className="map-flow">
            <span className="node"><i />CRI files</span><b />
            <span className="node"><i />Queue</span><b />
            <span className="node node-alert"><i />HEC ACK</span>
          </div>
          <div className="signal"><span className="signal-dot" />Retries need a recovery contract.</div>
        </div>
      ) : topic === 'Infrastructure' ? (
        <div className="system-map">
          <span className="map-label">REQUEST PATH</span>
          <div className="map-flow">
            <span className="node"><i />Gateway</span><b />
            <span className="node"><i />Service</span><b />
            <span className="node node-alert"><i />Dependency</span>
          </div>
          <div className="signal"><span className="signal-dot" />Healthy nodes. An incomplete picture.</div>
        </div>
      ) : topic === 'Agent workflows' ? (
        <div className="agent-map">
          <span className="map-label">INDEPENDENT WORK. SHARED CONTEXT.</span>
          <div className="agent-hub"><span /><span /><span /></div>
          <div className="agent-lines" />
          <div className="agent-tasks"><span>Scope</span><span>Evidence</span><span>Outcome</span></div>
        </div>
      ) : (
        <div className="resource-map">
          <span className="map-label">BEFORE THE DELETE BUTTON</span>
          <div className="resource-row"><span className="resource-icon" /><span>Ownership</span><i>Verified</i></div>
          <div className="resource-row"><span className="resource-icon" /><span>Dependencies</span><i>Reviewed</i></div>
          <div className="resource-row"><span className="resource-icon" /><span>Recovery plan</span><i className="pending">Required</i></div>
        </div>
      )}
    </div>
  );
}

function Header() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <a className="brand" href="/blog/"><span className="brand-mark" aria-hidden="true"><i /><i /><i /></span>asancheza<span className="brand-divider">/</span><span className="brand-section">Writing</span></a>
        <nav aria-label="Main navigation">
          <a className="nav-active" href="/blog/" aria-current="true">Blog</a>
          <a href="/opensource/">Open source</a>
          <a className="github-link" href="https://github.com/asancheza/blog">GitHub <Arrow /></a>
        </nav>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div><a href="https://alejandrosanchezacosta.com">Alejandro Sanchez Acosta</a><span>Notes from the engineering side.</span></div>
      <p>Examples are illustrative; demos use synthetic data.</p>
      <a href="/opensource/">Explore open source <Arrow /></a>
    </footer>
  );
}

function ArticleCard({ article }) {
  return (
    <article className="article-card">
      <a className="card-art-link" href={article.url} aria-label={`Read ${article.title}`}><Artwork topic={article.topic} /></a>
      <div className="card-content">
        <div className="article-meta"><span>{article.topic}</span><span>{article.minutes} min read</span></div>
        <h3><a href={article.url}>{article.title}</a></h3>
        <p>{article.description}</p>
        <a className="text-link" href={article.url}>Read the story <Arrow /></a>
      </div>
    </article>
  );
}

function Home() {
  const [category, setCategory] = useState('All writing');
  const visible = articles.filter(article => category === 'All writing' || article.topic === category);
  return (
    <>
      <section className="hero">
        <a className="edition" href="#writing"><span className="status-dot" />From the engineering notebook<span aria-hidden="true">&rarr;</span></a>
        <h1>Notes on building<br />and <span>running software.</span></h1>
        <p>Kubernetes, log delivery, cloud operations, and agent workflows.<br className="desktop-break" /> What to check, what to try, and where the tools fall short.</p>
        <div className="hero-bottom"><span className="mono">KUBERNETES / CLOUD / DEVELOPMENT</span><a href="#writing">Browse the articles <span aria-hidden="true">&darr;</span></a></div>
      </section>
      <section className="featured-section" aria-labelledby="featured-heading">
        <a className="featured-art" href={featured.url} aria-label={`Read ${featured.title}`}><Artwork topic={featured.topic} large /></a>
        <div className="featured-copy">
          <p className="eyebrow" id="featured-heading"><span className="status-dot" />THE FEATURED STORY</p>
          <div className="article-meta"><span>{featured.topic}</span><span>{featured.minutes} min read</span></div>
          <h2><a href={featured.url}>{featured.title}</a></h2>
          <p>{featured.description}</p>
          <a className="button" href={featured.url}>Read the story <span aria-hidden="true">&rarr;</span></a>
        </div>
      </section>
      <section className="writing-section" id="writing" aria-labelledby="writing-heading">
        <div className="section-heading"><div><p className="eyebrow">THE NOTEBOOK</p><h2 id="writing-heading">Articles</h2></div><p>Practical notes and walkthroughs.<br />With links to the source.</p></div>
        <div className="filter-bar">
          <div className="filters" role="group" aria-label="Filter articles by topic">{categories.map(item => <button key={item} aria-pressed={category === item} onClick={() => setCategory(item)}>{item}</button>)}</div>
          <span className="article-count" role="status" aria-live="polite">{visible.length} {visible.length === 1 ? 'article' : 'articles'}</span>
        </div>
        <div className="article-grid">{visible.map(article => <ArticleCard key={article.slug} article={article} />)}</div>
      </section>
      <section className="closing"><span className="brand-mark" aria-hidden="true"><i /><i /><i /></span><h2>Projects mentioned<br />in these notes.</h2><a href="/opensource/">Browse open source projects <Arrow /></a></section>
    </>
  );
}

function Article({ article }) {
  const related = articles.filter(item => item.slug !== article.slug);
  return (
    <>
      <article className="article-page">
        <header className="article-heading"><a className="back-link" href="/blog/"><span aria-hidden="true">&larr;</span> All writing</a><div className="article-meta"><span>{article.topic}</span><span>{article.minutes} min read</span></div><h1>{article.title}</h1><p className="article-deck">{article.description}</p><span className="byline">By Alejandro Sanchez Acosta</span></header>
        <Artwork topic={article.topic} large />
        <div className="prose"><ReactMarkdown>{article.body}</ReactMarkdown></div>
      </article>
      <section className="related" aria-labelledby="related-heading"><p className="eyebrow">RELATED READING</p><h2 id="related-heading">More from the notebook</h2><div className="article-grid">{related.map(item => <ArticleCard key={item.slug} article={item} />)}</div></section>
    </>
  );
}

export function App({ pathname }) {
  const normalized = pathname.replace(/\/+$/, '');
  const article = articles.find(item => item.url.replace(/\/+$/, '') === normalized);
  const home = normalized === '/blog';
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main">{home ? <Home /> : article ? <Article article={article} /> : <section className="not-found"><p className="eyebrow">404 / PAGE NOT FOUND</p><h1>This path ends here.</h1><p>The next good question is back in the notebook.</p><a className="button" href="/blog/">Back to the writing <Arrow /></a></section>}</main>
      <Footer />
    </>
  );
}
