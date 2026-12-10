import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import ReactDOM from 'react-dom';
import Site from './Site';

const redirectLegacyRoute = () => {
  const { pathname, search, hash } = window.location;

  if (pathname === '/' && /^#\/(?:projects\/?)?$/.test(hash)) {
    const destination = hash === '#/' ? '/' : '/projects/';
    window.location.replace(`${destination}${search}`);
    return true;
  }
  return false;
};

if (!redirectLegacyRoute()) {
  window.addEventListener('hashchange', redirectLegacyRoute);
  const root = document.getElementById('root');
  const render = root.hasChildNodes() ? ReactDOM.hydrate : ReactDOM.render;
  render(
    <BrowserRouter>
      <Site />
    </BrowserRouter>,
    root
  );
}
