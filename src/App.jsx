import React, { useState, useEffect } from 'react';
import './App.css';

import Repos from './components/repos/Repos';
import Sidebar from './components/sidebar/Sidebar';

import { getRepositoriesCached } from './utils/helpers';
import { sort } from './utils/sorting';
import { GITUSER } from 'config.json';

const App = () => {
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [attempt, setAttempt] = useState(0);
  const [sorting, setSorting] = useState({
    by: 'created_at',
    order: 'desc'
  });

  useEffect(() => {
    let active = true;

    const fetchRepos = async () => {
      setLoading(true);
      setError('');

      try {
        const fetchedRepos = await getRepositoriesCached();
        if (active) setRepos(fetchedRepos);
      } catch (fetchError) {
        if (active) {
          setError(
            fetchError instanceof Error
              ? fetchError.message
              : 'The GitHub repository request failed.'
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    fetchRepos();
    return () => {
      active = false;
    };
  }, [attempt]);

  const onSortChange = (by, order) => {
    setSorting({ by, order });
  };

  return (
    <main className="repositories-page" id="main-content" tabIndex={-1}>
      <div className="repositories-heading">
        <p className="eyebrow">Public code</p>
        <h1>Github Repositories</h1>
        <p>
          An automatically updated catalogue of public experiments, tools, and
          earlier work. Repositories are listed from GitHub without a featured
          selection.
        </p>
      </div>
      <Sidebar
        onSortChange={onSortChange}
        sortBy={sorting.by}
        order={sorting.order}
      />
      {loading && (
        <p className="repository-message" role="status">
          Loading repositories from GitHub...
        </p>
      )}
      {error && (
        <div className="repository-message repository-error" role="alert">
          <h2>Repositories could not be loaded</h2>
          <p>{error}</p>
          <p>
            You can still browse{' '}
            <a href={`https://github.com/${GITUSER}?tab=repositories`}>
              the repositories directly on GitHub
            </a>{' '}
            or use About Me to read about my engineering experience.
          </p>
          <button
            className="button"
            type="button"
            onClick={() => setAttempt((previous) => previous + 1)}
          >
            Try again
          </button>
        </div>
      )}
      {!loading && !error && repos.length === 0 && (
        <p className="repository-message" role="status">
          No public, non-fork repositories with descriptions were found.{' '}
          <a href={`https://github.com/${GITUSER}`}>View the GitHub profile</a>.
        </p>
      )}
      {!loading && !error && (
        <Repos repos={sort([...repos], sorting.by, sorting.order)} />
      )}
    </main>
  );
};

export default App;
