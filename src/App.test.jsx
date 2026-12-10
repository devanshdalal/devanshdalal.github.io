import React from 'react';
import ReactDOM from 'react-dom';
import { act } from 'react-dom/test-utils';
import App from './App';
import { getRepositoriesCached } from './utils/helpers';

jest.mock('./utils/helpers', () => ({
  getRepositoriesCached: jest.fn(),
  repositoryLogo: jest.fn(() => 'logo.png'),
  languageLogo: jest.fn(() => 'language.png')
}));

let container;

beforeEach(() => {
  jest.clearAllMocks();
  container = document.createElement('div');
  document.body.appendChild(container);
});

afterEach(() => {
  act(() => {
    ReactDOM.unmountComponentAtNode(container);
  });
  container.remove();
});

it('shows a request failure and lets the visitor retry successfully', async () => {
  getRepositoriesCached
    .mockRejectedValueOnce(new Error('GitHub is temporarily unavailable.'))
    .mockResolvedValueOnce([
      {
        id: 1,
        name: 'recovered-tool',
        description: 'A public tool',
        created_at: '2024-01-01',
        stargazers_count: 0,
        html_url: 'https://github.com/example/recovered-tool'
      }
    ]);

  await act(async () => {
    ReactDOM.render(<App />, container);
  });

  expect(container.querySelector('[role="alert"]').textContent).toContain(
    'GitHub is temporarily unavailable.'
  );
  const retry = Array.from(container.querySelectorAll('button')).find(
    (button) => button.textContent === 'Try again'
  );

  await act(async () => {
    retry.dispatchEvent(new MouseEvent('click', { bubbles: true }));
  });

  expect(container.querySelector('[role="alert"]')).toBeNull();
  expect(container.querySelector('.repo-title').textContent).toBe(
    'recovered-tool'
  );
  expect(getRepositoriesCached).toHaveBeenCalledTimes(2);
});

it('keeps date, star, and order sorting consistent with the controls', async () => {
  getRepositoriesCached.mockResolvedValue([
    {
      id: 1,
      name: 'older',
      description: 'An older tool',
      created_at: '2020-01-01',
      stargazers_count: 5
    },
    {
      id: 2,
      name: 'newer',
      description: 'A newer tool',
      created_at: '2024-01-01',
      stargazers_count: 1
    }
  ]);
  await act(async () => {
    ReactDOM.render(<App />, container);
  });
  expect(container.querySelector('.repo-title').textContent).toBe('newer');

  const stars = Array.from(container.querySelectorAll('button')).find(
    (button) => button.textContent === 'Stars'
  );
  act(() => {
    stars.dispatchEvent(new MouseEvent('click', { bubbles: true }));
  });
  expect(stars.getAttribute('aria-pressed')).toBe('true');
  expect(container.querySelector('.repo-title').textContent).toBe('older');

  const ascending = Array.from(container.querySelectorAll('button')).find(
    (button) => button.textContent === 'Ascending'
  );
  act(() => {
    ascending.dispatchEvent(new MouseEvent('click', { bubbles: true }));
  });
  expect(ascending.getAttribute('aria-pressed')).toBe('true');
  expect(container.querySelector('.repo-title').textContent).toBe('newer');
});

it('distinguishes an empty catalogue from an unfinished request', async () => {
  getRepositoriesCached.mockResolvedValue([]);

  await act(async () => {
    ReactDOM.render(<App />, container);
  });

  expect(container.querySelector('[role="status"]').textContent).toContain(
    'No public, non-fork repositories'
  );
  expect(container.querySelector('[role="alert"]')).toBeNull();
});
