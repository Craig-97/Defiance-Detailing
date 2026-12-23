import { render } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useMenuLock } from './useMenuLock';

const Page = ({ open, onClose }: { open: boolean; onClose: () => void }) => {
  useMenuLock({ open, onClose });
  return <main>Page</main>;
};

describe('useMenuLock', () => {
  let widen: () => void;

  beforeEach(() => {
    const media = {
      matches: false,
      addEventListener: (_: string, listener: () => void) => {
        widen = () => {
          media.matches = true;
          listener();
        };
      },
      removeEventListener: vi.fn()
    };
    vi.stubGlobal('matchMedia', () => media);
  });
  afterEach(() => vi.unstubAllGlobals());

  it('locks the page only while open', () => {
    const { container, rerender } = render(<Page open onClose={vi.fn()} />);
    const main = container.querySelector('main');
    expect(main).toHaveAttribute('inert');
    expect(document.documentElement.style.overflow).toBe('hidden');

    rerender(<Page open={false} onClose={vi.fn()} />);
    expect(main).not.toHaveAttribute('inert');
    expect(document.documentElement.style.overflow).toBe('');
  });

  it('closes on Escape, and when the screen grows past the menu', async () => {
    const onClose = vi.fn();
    render(<Page open onClose={onClose} />);
    await userEvent.keyboard('{Escape}');
    expect(onClose).toHaveBeenCalledTimes(1);
    widen();
    expect(onClose).toHaveBeenCalledTimes(2);
  });
});
