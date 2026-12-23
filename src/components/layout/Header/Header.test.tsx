import { act, render, screen, waitFor } from '@testing-library/react';
import { motionValue } from 'motion/react';
import { Header } from './Header';

const route = vi.hoisted(() => ({ segment: null as string | null }));
vi.mock('next/navigation', () => ({ useSelectedLayoutSegment: () => route.segment }));

// jsdom never scrolls, so the test moves the scroll position itself
const scrollY = motionValue(0);
vi.mock('motion/react', async importOriginal => ({
  ...(await importOriginal<object>()),
  useScroll: () => ({ scrollY })
}));

describe('Header', () => {
  afterEach(() => {
    route.segment = null;
  });

  it('marks the section being viewed, and nothing on a 404', () => {
    route.segment = 'services';
    const { unmount } = render(<Header />);
    expect(screen.getByRole('link', { current: 'page' })).toHaveTextContent('Services');
    unmount();

    route.segment = '/_not-found';
    render(<Header />);
    expect(screen.queryByRole('link', { current: 'page' })).toBeNull();
  });

  it('comes back when focus moves into it while it is tucked away', async () => {
    render(<Header />);
    const header = screen.getByRole('banner');
    act(() => scrollY.set(1500));
    await waitFor(() => expect(header.style.transform).toContain('-110%'));

    act(() => screen.getAllByRole('link', { name: 'Services' })[0].focus());
    await waitFor(() => expect(header.style.transform).not.toContain('-110%'));
  });
});
