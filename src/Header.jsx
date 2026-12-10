import React from 'react';

import LogoButton from './components/header/logo-button/LogoButton';
import Links from './components/header/links/Links';

import './header.css';

const Header = ({ children, path }) => (
  <div>
    <a className="skip-link" href="#main-content">
      Skip to content
    </a>
    <header className="site-header">
      <div className="site-header-content">
        <LogoButton />
        <Links path={path} />
      </div>
    </header>
    {children}
  </div>
);

export default Header;
