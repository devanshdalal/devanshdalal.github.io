import React from 'react';
import { Link } from 'react-router-dom';
import { DISPLAYNAME } from 'config.json';

import './logo-button.css';

const LogoButton = () => {
  const initials = DISPLAYNAME.split(' ')
    .map((part) => part.charAt(0))
    .join('');

  return (
    <Link className="logo" to="/" aria-label={`${DISPLAYNAME} home`}>
      <span className="logo-mark" aria-hidden="true">
        {initials}
      </span>
      <span>{DISPLAYNAME}</span>
    </Link>
  );
};

export default LogoButton;
