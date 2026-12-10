import React from 'react';
import './links.css';

const Links = ({ path }) => (
  <nav className="header-navigation" aria-label="Main navigation">
    <a className="header-links" href="/#engineering-impact">
      Work
    </a>
    <a className="header-links" href="/#experience">
      Experience
    </a>
    <a
      href="/projects/"
      className="header-links"
      aria-current={/^\/projects\/?$/.test(path) ? 'page' : undefined}
    >
      Code
    </a>
    <a className="header-links" href="/#contact">
      Contact
    </a>
  </nav>
);

export default Links;
