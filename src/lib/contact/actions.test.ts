import { getActiveServices } from '../services';
import { submitEnquiry } from './actions';
import { INITIAL_ENQUIRY_STATE } from './state';

vi.mock('server-only', () => ({}));

const request = vi.hoisted(() => ({ headers: new Headers() }));
vi.mock('next/headers', () => ({ headers: async () => request.headers }));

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
    request.headers = new Headers();
    vi.restoreAllMocks();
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
    const log = vi.spyOn(console, 'error').mockImplementation(() => undefined);
    const state = await submitEnquiry(INITIAL_ENQUIRY_STATE, form());
    expect(state.status).toBe('error');
    expect(state.values?.name).toBe('Sam');
    expect(log).toHaveBeenCalledOnce();
  });

  it('thanks a bot that fills the hidden field, and sends nothing', async () => {
    vi.stubEnv('RESEND_API_KEY', 'test-key');
    vi.stubEnv('CONTACT_TO_EMAIL', 'info@example.com');
    const fetch = vi.fn();
    vi.stubGlobal('fetch', fetch);
    const data = form();
    data.set('website', 'https://spam.example');
    const state = await submitEnquiry(INITIAL_ENQUIRY_STATE, data);
    expect(state.status).toBe('success');
    expect(fetch).not.toHaveBeenCalled();
  });

  it('keeps line breaks out of the email subject', async () => {
    vi.stubEnv('RESEND_API_KEY', 'test-key');
    vi.stubEnv('CONTACT_TO_EMAIL', 'info@example.com');
    const fetch = vi.fn().mockResolvedValue(new Response('{}', { status: 200 }));
    vi.stubGlobal('fetch', fetch);
    const data = form();
    data.set('vehicle', 'Ford\r\nBcc: someone@example.com');
    await submitEnquiry(INITIAL_ENQUIRY_STATE, data);
    expect(JSON.parse(fetch.mock.calls[0][1].body).subject).not.toMatch(/[\r\n]/);
  });

  it('stops one visitor sending enquiry after enquiry', async () => {
    vi.stubEnv('RESEND_API_KEY', '');
    request.headers = new Headers({ 'x-forwarded-for': '203.0.113.7' });
    const statuses = [];
    for (let i = 0; i < 6; i++) {
      statuses.push((await submitEnquiry(INITIAL_ENQUIRY_STATE, form())).status);
    }
    expect(statuses).toEqual([...Array(5).fill('success'), 'error']);
  });
});
