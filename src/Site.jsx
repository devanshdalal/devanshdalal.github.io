import React from 'react';
import { Route, Switch, useLocation } from 'react-router-dom';
import AboutMe from './AboutMe';
import App from './App';
import CaseStudy from './CaseStudy';
import Header from './Header';
import NotFound from './NotFound';

const Site = () => {
  const { pathname } = useLocation();

  return (
    <Header path={pathname}>
      <Switch>
        <Route exact path="/" component={AboutMe} />
        <Route exact path="/projects" component={App} />
        <Route
          exact
          path="/work/:slug"
          render={({ match }) => <CaseStudy slug={match.params.slug} />}
        />
        <Route component={NotFound} />
      </Switch>
    </Header>
  );
};

export default Site;
