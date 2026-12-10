import React from 'react';
import { Link } from 'react-router-dom';

import './links.css';

const Links = ({ path }) => (
  <nav className="header-navigation" aria-label="Main navigation">
    <Link
      to="/"
      className="header-links"
      aria-current={path === '/' ? 'page' : undefined}
    >
      About Me
    </Link>
    <Link
      to="/projects"
      className="header-links"
      aria-current={path === '/projects' ? 'page' : undefined}
    >
      Github Repositories
    </Link>
  </nav>
);

export default Links;
