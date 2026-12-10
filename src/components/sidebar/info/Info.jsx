import React from 'react';
import { GITUSER } from 'config.json';

import './info.css';

const Info = () => (
  <a className="info" href={`https://github.com/${GITUSER}?tab=repositories`}>
    View all on GitHub
  </a>
);

export default Info;
