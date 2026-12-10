import React from 'react';

const NotFound = () => (
  <main className="portfolio-section not-found" id="main-content" tabIndex={-1}>
    <p className="eyebrow">404 / Page not found</p>
    <h1>This page could not be found.</h1>
    <p>The address may be incorrect, or the page may have moved.</p>
    <a className="button" href="/#engineering-impact">
      Explore engineering work
    </a>
  </main>
);

export default NotFound;
