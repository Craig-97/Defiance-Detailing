import { getActiveServices } from '../services';
import { submitEnquiry } from './actions';
import { INITIAL_ENQUIRY_STATE } from './state';

vi.mock('server-only', () => ({}));

const form = () => {
  const data = new FormData();
  data.set('name', 'Sam');
  data.set('email', 'sam@example.com');
  data.set('vehicle', 'Ford Focus');
  data.set('service', getActiveServices()[0].name);
  return data;
};

describe('submitEnquiry', () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
  });

  it('shows the thank-you marked as a demo when email is not set up', async () => {
    vi.stubEnv('RESEND_API_KEY', '');
    vi.stubEnv('CONTACT_TO_EMAIL', '');
    const state = await submitEnquiry(INITIAL_ENQUIRY_STATE, form());
    expect(state.status).toBe('success');
    expect(state.demo).toBe(true);
  });

  it('still checks the fields in demo mode', async () => {
    vi.stubEnv('RESEND_API_KEY', '');
    const data = form();
    data.set('email', 'not an email');
    const state = await submitEnquiry(INITIAL_ENQUIRY_STATE, data);
    expect(state.status).toBe('error');
    expect(state.fieldErrors?.email).toBeDefined();
  });

  it('sends for real, with no demo note, once email is set up', async () => {
    vi.stubEnv('RESEND_API_KEY', 'test-key');
    vi.stubEnv('CONTACT_TO_EMAIL', 'info@example.com');
    const fetch = vi.fn().mockResolvedValue(new Response('{}', { status: 200 }));
    vi.stubGlobal('fetch', fetch);
    const state = await submitEnquiry(INITIAL_ENQUIRY_STATE, form());
    expect(fetch).toHaveBeenCalledOnce();
    expect(state).toMatchObject({ status: 'success' });
    expect(state.demo).toBeUndefined();
  });

  it('owns up when a real send fails', async () => {
    vi.stubEnv('RESEND_API_KEY', 'test-key');
    vi.stubEnv('CONTACT_TO_EMAIL', 'info@example.com');
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response('{}', { status: 500 })));
    const state = await submitEnquiry(INITIAL_ENQUIRY_STATE, form());
    expect(state.status).toBe('error');
    expect(state.values?.name).toBe('Sam');
  });
});
