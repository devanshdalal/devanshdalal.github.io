import React from 'react';

import RepoCard from './repo-card/RepoCard';

import './repos.css';

const Repos = ({ repos }) => (
  <div className="content-grid">
    {repos.map((repo) => (
      <RepoCard repo={repo} key={repo.id} />
    ))}
  </div>
);

export default Repos;
