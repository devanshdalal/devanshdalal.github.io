import React from 'react';
import ReactDOM from 'react-dom';
import { act } from 'react-dom/test-utils';
import { MemoryRouter } from 'react-router-dom';
import App from './App';
import Site from './Site';
import { CASE_STUDIES, LINKEDIN, RESUME } from './config.json';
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

it('links the professional homepage to readable case studies without fetching repositories', () => {
  act(() => {
    ReactDOM.render(
      <MemoryRouter initialEntries={['/']}>
        <Site />
      </MemoryRouter>,
      container
    );
  });

  expect(container.querySelectorAll('.case-link')).toHaveLength(3);
  for (const study of CASE_STUDIES) {
    expect(
      container.querySelector(`a[href="/work/${study.slug}/"]`)
    ).not.toBeNull();
  }
  expect(container.querySelector('#experience')).not.toBeNull();
  expect(container.querySelector('#contact')).not.toBeNull();
  expect(container.querySelector(`a[href="${LINKEDIN}"]`)).not.toBeNull();
  expect(
    container.querySelector(`#contact a[href="${RESUME}"]`).textContent
  ).toBe('View resume');
  expect(getRepositoriesCached).not.toHaveBeenCalled();
});

it.each(CASE_STUDIES)(
  'renders the $slug case study directly with ownership, outcomes, and related work',
  (study) => {
    act(() => {
      ReactDOM.render(
        <MemoryRouter initialEntries={[`/work/${study.slug}/`]}>
          <Site />
        </MemoryRouter>,
        container
      );
    });

    expect(container.querySelector('h1').textContent).toBe(study.title);
    expect(
      container.querySelector('#role-heading').parentElement.textContent
    ).toContain(study.ownership);
    expect(container.querySelector('.case-outcomes').textContent).toContain(
      study.outcomes[0]
    );
    expect(container.querySelectorAll('.diagram-flow')).toHaveLength(
      study.diagram.flows.length
    );
    expect(container.querySelectorAll('.related-studies a')).toHaveLength(2);
    expect(
      container.querySelector(`#contact a[href="${RESUME}"]`).textContent
    ).toBe('View resume');
    expect(getRepositoriesCached).not.toHaveBeenCalled();
  }
);

it.each(['/work/unknown/', '/missing-page/'])(
  'shows a useful not-found page for %s instead of an empty screen',
  (pathname) => {
    act(() => {
      ReactDOM.render(
        <MemoryRouter initialEntries={[pathname]}>
          <Site />
        </MemoryRouter>,
        container
      );
    });

    expect(container.querySelector('h1').textContent).toContain(
      'could not be found'
    );
    expect(
      container.querySelector('main a[href="/#engineering-impact"]')
    ).not.toBeNull();
  }
);
