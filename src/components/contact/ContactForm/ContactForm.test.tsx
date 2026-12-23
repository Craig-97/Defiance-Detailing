import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ContactForm } from './ContactForm';

// The real action, minus sending: no request to read headers from, and email isn't set up
vi.mock('next/headers', () => ({ headers: async () => new Headers() }));

const SERVICES = [
  { slug: 'full-valet', name: 'Full Valet' },
  { slug: 'mini-valet', name: 'Mini Valet' }
];

describe('ContactForm', () => {
  beforeEach(() => {
    vi.stubEnv('RESEND_API_KEY', '');
    vi.stubGlobal('matchMedia', () => ({
      matches: false,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn()
    }));
    window.history.replaceState(null, '', '/contact?service=full-valet');
  });
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
    window.history.replaceState(null, '', '/');
  });

  it('keeps every choice after a failed submit and focuses the first field to fix', async () => {
    const user = userEvent.setup();
    render(<ContactForm services={SERVICES} />);
    const service = screen.getByLabelText('Service');
    expect(service).toHaveValue('Full Valet');

    await user.selectOptions(service, 'Mini Valet');
    await user.selectOptions(screen.getByLabelText(/Where should we clean it/), 'At my work');
    await user.selectOptions(screen.getByLabelText(/How did you find us/), 'Google Maps');
    await user.type(screen.getByLabelText('Make and model'), 'Ford Focus');
    await user.click(screen.getByRole('button', { name: 'Send enquiry' }));

    await waitFor(() => expect(screen.getByLabelText('Name')).toHaveFocus());
    expect(screen.getByLabelText('Service')).toHaveValue('Mini Valet');
    expect(screen.getByLabelText(/Where should we clean it/)).toHaveValue('At my work');
    expect(screen.getByLabelText(/How did you find us/)).toHaveValue('Google Maps');
    expect(screen.getByLabelText('Make and model')).toHaveValue('Ford Focus');
  });
});
