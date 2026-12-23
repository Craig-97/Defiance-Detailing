import { NextRequest } from 'next/server';
import { SERVICES } from './content';
import { proxy } from './proxy';

const visit = (path: string) => proxy(new NextRequest(`https://example.com${path}`));
const rewriteOf = (path: string) => visit(path).headers.get('x-middleware-rewrite');

describe('proxy', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('lets every visible service and town page through', () => {
    for (const service of SERVICES.filter(({ status }) => status !== 'hidden')) {
      expect(rewriteOf(`/services/${service.slug}`)).toBeNull();
    }
    expect(rewriteOf('/areas/livingston')).toBeNull();
  });

  it('sends unknown slugs to the 404 page', () => {
    expect(rewriteOf('/services/nope')).toBe('https://example.com/404');
    expect(rewriteOf('/areas/nope')).toBe('https://example.com/404');
  });

  it('sets the 404 status itself, which Vercel needs', () => {
    expect(visit('/services/nope').status).toBe(404);
    expect(visit('/areas/nope').status).toBe(404);
  });

  it('sends a hidden service to the 404 page', () => {
    const [service] = SERVICES;
    vi.spyOn(service, 'status', 'get').mockReturnValue('hidden');
    expect(rewriteOf(`/services/${service.slug}`)).toBe('https://example.com/404');
  });
});
