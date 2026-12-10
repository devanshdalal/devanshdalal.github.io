const fs = require('fs');
const path = require('path');
const { JSDOM, VirtualConsole } = require('jsdom');
const { homepage } = require('../package.json');
const { CASE_STUDIES, DISPLAYNAME } = require('../src/config.json');

const buildDirectory = path.resolve(__dirname, '..', 'build');
const template = fs.readFileSync(
  path.join(buildDirectory, 'index.html'),
  'utf8'
);
const origin = new URL(homepage).origin;
const slugs = CASE_STUDIES.map((study) => study.slug);

if (
  slugs.some((slug) => !/^[a-z0-9-]+$/.test(slug)) ||
  new Set(slugs).size !== slugs.length
) {
  throw new Error('Case-study slugs must be unique, lowercase URL segments.');
}

const pages = [
  { pathname: '/' },
  ...CASE_STUDIES.map((study) => ({
    pathname: `/work/${study.slug}/`,
    title: `${study.title} | ${DISPLAYNAME}`,
    description: study.summary,
    article: true
  })),
  {
    pathname: '/projects/',
    title: `Public repositories | ${DISPLAYNAME}`,
    description:
      'An automatically updated catalogue of public experiments, tools, and earlier work.',
    catalogue: true
  },
  {
    pathname: '/404.html',
    title: `Page not found | ${DISPLAYNAME}`,
    description:
      'This page could not be found. Explore the engineering portfolio.',
    notFound: true
  }
];

for (const page of pages) {
  const errors = [];
  const virtualConsole = new VirtualConsole();
  virtualConsole.on('jsdomError', (error) => errors.push(error.message));
  virtualConsole.on('error', (...messages) => errors.push(messages.join(' ')));
  const dom = new JSDOM(template, {
    url: `${origin}${page.pathname}`,
    runScripts: 'outside-only',
    pretendToBeVisual: true,
    virtualConsole
  });

  try {
    const { document } = dom.window;

    // The catalogue remains live; professional pages never need an API request.
    if (!page.catalogue) {
      for (const script of document.querySelectorAll('script')) {
        let source = script.textContent;
        if (script.src) {
          const url = new URL(script.src);
          if (url.origin !== origin) {
            throw new Error(
              `Cannot prerender an external script: ${script.src}`
            );
          }
          const filename = path.join(
            buildDirectory,
            ...url.pathname.split('/').filter(Boolean)
          );
          source = fs.readFileSync(filename, 'utf8');
        }
        dom.window.eval(source);
      }

      if (errors.length || !document.querySelector('#root main h1')) {
        throw new Error(
          `Prerender failed for ${page.pathname}: ${errors.join('; ') ||
            'No main heading was rendered.'}`
        );
      }
    }

    if (page.title) {
      document.title = page.title;
      document
        .querySelector('meta[property="og:title"]')
        .setAttribute('content', page.title);
      document
        .querySelector('meta[name="twitter:title"]')
        .setAttribute('content', page.title);
    }
    if (page.description) {
      for (const selector of [
        'meta[name="description"]',
        'meta[property="og:description"]',
        'meta[name="twitter:description"]'
      ]) {
        document
          .querySelector(selector)
          .setAttribute('content', page.description);
      }
    }
    const canonical = `${origin}${page.pathname}`;
    document.querySelector('link[rel="canonical"]').href = canonical;
    document
      .querySelector('meta[property="og:url"]')
      .setAttribute('content', canonical);
    document
      .querySelector('meta[property="og:type"]')
      .setAttribute('content', page.article ? 'article' : 'website');

    if (page.notFound) {
      const robots = document.createElement('meta');
      robots.name = 'robots';
      robots.content = 'noindex';
      document.head.appendChild(robots);
    }

    const output = page.notFound
      ? path.join(buildDirectory, '404.html')
      : path.join(
          buildDirectory,
          ...page.pathname.split('/').filter(Boolean),
          'index.html'
        );
    fs.mkdirSync(path.dirname(output), { recursive: true });
    fs.writeFileSync(output, dom.serialize());
    console.log(
      `${page.catalogue ? 'Live catalogue shell' : 'Prerendered'}: ${
        page.pathname
      }`
    );
  } finally {
    dom.window.close();
  }
}

const urls = pages
  .filter((page) => !page.notFound)
  .map((page) => `  <url><loc>${origin}${page.pathname}</loc></url>`)
  .join('\n');
fs.writeFileSync(
  path.join(buildDirectory, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
);
fs.writeFileSync(
  path.join(buildDirectory, 'robots.txt'),
  `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`
);
