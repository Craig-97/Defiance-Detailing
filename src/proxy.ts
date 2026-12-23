import { NextRequest, NextResponse } from 'next/server';
import { getAreaPage } from '~/lib/area';
import { getVisibleService } from '~/lib/services';

/*
 * Gives unknown and hidden service and town URLs a real 404 status. The pages can't: with Cache
 * Components their shell is sent first, which fixes the status at 200 before notFound() runs.
 */
const EXISTS: Record<string, (slug: string) => unknown> = {
  services: getVisibleService,
  areas: getAreaPage
};

export const proxy = (request: NextRequest) => {
  const [, section, slug] = request.nextUrl.pathname.split('/');
  if (EXISTS[section]?.(slug)) return NextResponse.next();
  // No route has this path, so it renders not-found. Vercel keeps the rewrite's own status, which
  // is 200 unless set here.
  return NextResponse.rewrite(new URL('/404', request.url), { status: 404 });
};

export const config = { matcher: ['/services/:slug', '/areas/:slug'] };
