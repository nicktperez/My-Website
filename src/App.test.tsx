import { render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, test, vi } from 'vitest';
import App from './App';

beforeEach(() => {
  vi.stubGlobal('matchMedia', vi.fn((query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    addListener: vi.fn(),
    removeListener: vi.fn(),
    dispatchEvent: vi.fn(),
  })));
});

describe('Portfolio homepage', () => {
  test('renders experience first after hero and exposes core headings', () => {
    render(<App />);

    expect(screen.getByRole('heading', { level: 1, name: /Good morning.\s*I’m Nick./i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'View experience' })).toHaveAttribute('href', '#experience');

    const headings = screen.getAllByRole('heading', { level: 2 }).filter(h => !h.closest('.daylight')).map(h => h.textContent);
    expect(headings).toEqual([
      'Experience',
      'Keeping county systems running through the Caldor Fire',
      'What I work with',
      'Projects & experiments',
      'Get in touch',
    ]);
    expect(screen.getByText('Sept 2022 – Present')).toBeVisible();
  });

  test('provides time navigation and direct links to each chapter', () => {
    render(<App />);
    for (const time of ['morning', 'daytime', 'sunset', 'night']) {
      expect(screen.getByRole('link', {name: new RegExp('^' + time)})).toHaveAttribute('href', '#' + time);
    }
    expect(screen.getByRole('link', {name:'Read my story'})).toHaveAttribute('href', '#story');
    expect(screen.getByRole('link', {name:'Explore projects'})).toHaveAttribute('href', '#work');
  });

  test('links project rows directly to GitHub', () => {
    render(<App />);

    expect(screen.getByRole('link', { name: /MacTrace/i })).toHaveAttribute('href', 'https://github.com/nicktperez/MacTrace');
    expect(screen.getByRole('link', { name: /AI Resume Tailor/i })).toHaveAttribute('href', 'https://github.com/nicktperez/AI-Resume-Builder');
  });
});
