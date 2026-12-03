import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';

beforeEach(() => {
  sessionStorage.clear();
  localStorage.clear();
  document.documentElement.setAttribute('data-theme', 'dark');
  // Simulate GitHub rate limiting: the page must stay usable.
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false, status: 403 }));
});

afterEach(() => vi.unstubAllGlobals());

describe('<App />', () => {
  it('renders every section of the page', async () => {
    render(<App />);
    expect(screen.getByRole('heading', { level: 1, name: 'Fernando Duarte' })).toBeInTheDocument();
    for (const name of ['Experience', 'Projects', 'Education', 'Mobile apps', 'Contact']) {
      expect(screen.getByRole('heading', { level: 2, name })).toBeInTheDocument();
    }
    expect(await screen.findByRole('alert')).toHaveTextContent(/limiting requests/i);
  });

  it('lets the visitor retry loading repositories', async () => {
    render(<App />);
    await screen.findByRole('alert');
    await userEvent.click(screen.getByRole('button', { name: /try again/i }));
    expect(await screen.findByRole('alert')).toBeInTheDocument();
    expect(fetch).toHaveBeenCalledTimes(2);
  });

  it('toggles and remembers the theme', async () => {
    render(<App />);
    await userEvent.click(screen.getByRole('button', { name: /switch to light theme/i }));
    expect(document.documentElement).toHaveAttribute('data-theme', 'light');
    expect(localStorage.getItem('theme')).toBe('light');
    expect(screen.getByRole('button', { name: /switch to dark theme/i })).toBeInTheDocument();
  });

  it('expands the curriculum on demand', async () => {
    render(<App />);
    const toggle = screen.getByRole('button', { name: /show curriculum/i });
    expect(toggle).toHaveAttribute('aria-expanded', 'false');
    await userEvent.click(toggle);
    expect(screen.getByRole('button', { name: /hide curriculum/i })).toHaveAttribute('aria-expanded', 'true');
    const education = screen.getByRole('region', { name: 'Education' });
    expect(within(education).getAllByText(/ECTS$/)).toHaveLength(29);
  });

  it('opens the mobile menu and closes it after navigating', async () => {
    render(<App />);
    expect(document.getElementById('mobile-menu')).toBeNull();
    await userEvent.click(screen.getByRole('button', { name: /open menu/i }));
    const menu = document.getElementById('mobile-menu');
    expect(menu).toBeInTheDocument();
    await userEvent.click(within(menu as HTMLElement).getByRole('link', { name: 'Projects' }));
    expect(document.getElementById('mobile-menu')).toBeNull();
  });
});
