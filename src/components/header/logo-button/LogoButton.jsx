import React from 'react';
import { DISPLAYNAME } from 'config.json';

import './logo-button.css';

const LogoButton = () => {
  const initials = DISPLAYNAME.split(' ')
    .map((part) => part.charAt(0))
    .join('');

  return (
    <a className="logo" href="/" aria-label={`${DISPLAYNAME} home`}>
      <span className="logo-mark" aria-hidden="true">
        {initials}
      </span>
      <span>{DISPLAYNAME}</span>
    </a>
  );
};

export default LogoButton;
