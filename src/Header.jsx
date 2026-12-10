import React from 'react';

import LogoButton from './components/header/logo-button/LogoButton';
import Links from './components/header/links/Links';

import './header.css';

const Header = ({ Component, path }) => (
  <div>
    <header className="site-header">
      <div className="site-header-content">
        <LogoButton />
        <Links path={path} />
      </div>
    </header>
    <Component />
  </div>
);

export default Header;
