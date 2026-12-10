import lscache from 'lscache';
import { getRepositoriesCached } from './helpers';

jest.mock('lscache', () => ({
  get: jest.fn(),
  set: jest.fn()
}));

const originalFetch = global.fetch;

const response = (data, status = 200, nextPage = false) => ({
  ok: status >= 200 && status < 300,
  status,
  headers: {
    get: (name) => {
      if (name === 'link' && nextPage) {
        return '<https://api.github.com/repos?page=2>; rel="next"';
      }
      if (name === 'x-ratelimit-remaining' && status === 403) return '0';
      return null;
    }
  },
  json: async () => data
});

beforeEach(() => {
  jest.resetAllMocks();
  lscache.get.mockReturnValue(null);
  global.fetch = jest.fn();
});

afterAll(() => {
  global.fetch = originalFetch;
});

it('loads every page, preserves catalogue filtering, and caches the result', async () => {
  global.fetch
    .mockResolvedValueOnce(
      response(
        [
          {
            name: 'tool',
            language: 'Python',
            description: 'A public tool',
            fork: false
          },
          { name: 'fork', description: 'A fork', fork: true },
          { name: 'undocumented', description: null, fork: false }
        ],
        200,
        true
      )
    )
    .mockResolvedValueOnce(
      response([
        {
          name: 'service',
          language: 'Java',
          description: 'A backend service',
          fork: false
        }
      ])
    );
  lscache.set.mockImplementation((key, value) => {
    lscache.get.mockReturnValue(value);
  });

  const repos = await getRepositoriesCached();

  expect(repos.map(({ name, language }) => ({ name, language }))).toEqual([
    { name: 'tool', language: 'python' },
    { name: 'service', language: 'java' }
  ]);
  expect(global.fetch.mock.calls[0][0]).toContain('per_page=100&page=1');
  expect(global.fetch.mock.calls[1][0]).toContain('per_page=100&page=2');
  expect(lscache.set).toHaveBeenCalledTimes(1);
  expect(await getRepositoriesCached()).toEqual(repos);
  expect(global.fetch).toHaveBeenCalledTimes(2);
});

it.each([403, 429])(
  'reports a rate limit for HTTP %s without caching the error',
  async (status) => {
    global.fetch.mockResolvedValue(response({ message: 'Limited' }, status));

    await expect(getRepositoriesCached()).rejects.toThrow(/rate limit/);
    expect(lscache.set).not.toHaveBeenCalled();
  }
);

it('reports other HTTP failures without treating them as repository data', async () => {
  global.fetch.mockResolvedValue(response({ message: 'Unavailable' }, 503));

  await expect(getRepositoriesCached()).rejects.toThrow(/HTTP 503/);
  expect(lscache.set).not.toHaveBeenCalled();
});

it('rejects an unexpected successful response instead of caching it', async () => {
  global.fetch.mockResolvedValue(
    response({ message: 'Not a repository list' })
  );

  await expect(getRepositoriesCached()).rejects.toThrow(/unexpected/);
  expect(lscache.set).not.toHaveBeenCalled();
});
