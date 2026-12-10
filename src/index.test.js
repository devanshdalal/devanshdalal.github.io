jest.mock('react-dom', () => ({
  render: jest.fn(),
  hydrate: jest.fn()
}));

const originalLocation = Object.getOwnPropertyDescriptor(window, 'location');
let browserLocation;
let listenerSpy;
let root;

beforeEach(() => {
  jest.resetModules();
  browserLocation = {
    pathname: '/',
    search: '?from=bookmark',
    hash: '',
    replace: jest.fn()
  };
  Object.defineProperty(window, 'location', {
    configurable: true,
    value: browserLocation
  });
  root = document.createElement('div');
  root.id = 'root';
  document.body.appendChild(root);
  listenerSpy = jest.spyOn(window, 'addEventListener');
});

afterEach(() => {
  for (const [type, listener] of listenerSpy.mock.calls) {
    if (type === 'hashchange') {
      window.removeEventListener(type, listener);
    }
  }
  listenerSpy.mockRestore();
  root.remove();
  Object.defineProperty(window, 'location', originalLocation);
});

it('redirects a legacy project bookmark opened on the current homepage', () => {
  require('./index');

  browserLocation.hash = '#/projects';
  window.dispatchEvent(new Event('hashchange'));

  expect(browserLocation.replace).toHaveBeenCalledWith(
    '/projects/?from=bookmark'
  );
});

it('preserves section anchors while handling a later legacy home bookmark', () => {
  require('./index');

  browserLocation.hash = '#contact';
  window.dispatchEvent(new Event('hashchange'));
  expect(browserLocation.replace).not.toHaveBeenCalled();

  browserLocation.hash = '#/';
  window.dispatchEvent(new Event('hashchange'));
  expect(browserLocation.replace).toHaveBeenCalledWith('/?from=bookmark');
});

it('still redirects an initial legacy bookmark before rendering the app', () => {
  browserLocation.hash = '#/projects';
  require('./index');

  expect(browserLocation.replace).toHaveBeenCalledWith(
    '/projects/?from=bookmark'
  );
  expect(require('react-dom').render).not.toHaveBeenCalled();
  expect(require('react-dom').hydrate).not.toHaveBeenCalled();
});
