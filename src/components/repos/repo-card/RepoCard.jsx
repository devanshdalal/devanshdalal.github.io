import React, { Component } from 'react';
import { repositoryLogo, languageLogo } from 'utils/helpers';

import './repo-card.css';
import './repo-card-categores.css';

class RepoCard extends Component {
  state = { repo_logo: repositoryLogo(this.props.repo) };

  imageNotFoundError = () => {
    const fallback = languageLogo(this.props.repo.language);
    if (this.state.repo_logo !== fallback) {
      this.setState({ repo_logo: fallback });
    }
  };

  render() {
    const { repo } = this.props;
    const { repo_logo } = this.state;

    return (
      <a
        className="repo"
        href={repo.html_url}
        target="_blank"
        rel="noopener noreferrer"
      >
        <div className="repo-image">
          <img
            className="repo-logo"
            src={repo_logo}
            onError={this.imageNotFoundError}
            alt=""
            loading="lazy"
          />
        </div>

        <div className="repo-info">
          <h2 className="repo-title">{repo.name}</h2>
          <div className="repo-description">{repo.description}</div>
          <div className="repo-stats">
            {repo.stargazers_count ? (
              <span>{repo.stargazers_count} stars</span>
            ) : null}
            {repo.forks ? <span>{repo.forks} forks</span> : null}
          </div>
        </div>
      </a>
    );
  }
}

export default RepoCard;
