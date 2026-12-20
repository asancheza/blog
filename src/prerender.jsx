import React from 'react';
import { renderToString } from 'react-dom/server';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { App } from './App.jsx';
import { articles } from './articles.js';

const template = await readFile('dist/index.html', 'utf8');
const escape = value => value.replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
const routes = [
  { pathname: '/blog/', file: 'index.html', title: 'Engineering notes', description: 'Problem-first writing on infrastructure, cloud operations, and working with agents.' },
  ...articles.map(article => ({ pathname: article.url, file: `${article.slug}/index.html`, ...article })),
  { pathname: '/blog/404', file: '404.html', title: 'Page not found', description: 'Return to the engineering notebook.' },
];

for (const route of routes) {
  const markup = renderToString(<App pathname={route.pathname} />);
  const head = `<meta name="description" content="${escape(route.description)}">\n<link rel="canonical" href="https://alejandrosanchezacosta.com${route.pathname}">`;
  const html = template
    .replace(/<title>.*?<\/title>/, `<title>${escape(route.title)} | Alejandro Sanchez Acosta</title>`)
    .replace('</head>', `${head}\n</head>`)
    .replace('<div id="root"></div>', `<div id="root">${markup}</div>`);
  const destination = `dist/${route.file}`;
  await mkdir(destination.slice(0, destination.lastIndexOf('/')), { recursive: true });
  await writeFile(destination, html);
}
await writeFile('dist/.nojekyll', '');
console.log(`Prerendered ${routes.length} pages under /blog/.`);
