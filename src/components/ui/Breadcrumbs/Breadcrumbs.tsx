import Link from 'next/link';
import { Crumb } from '~/lib/seo';
import { Icon } from '../Icon';

/* Visible breadcrumbs; the page adds the matching BreadcrumbList structured data */
export const Breadcrumbs = ({ crumbs }: { crumbs: Crumb[] }) => (
  <nav aria-label="Breadcrumb" className="text-sm text-subtle">
    <ol className="flex flex-wrap items-center gap-1.5">
      {crumbs.map((crumb, index) => {
        const isLast = index === crumbs.length - 1;
        return (
          <li key={crumb.path} className="flex items-center gap-1.5">
            {isLast ? (
              <span aria-current="page" className="text-muted">
                {crumb.name}
              </span>
            ) : (
              <>
                <Link
                  href={crumb.path}
                  className="rounded-sm focus-ring transition-colors hover:text-text">
                  {crumb.name}
                </Link>
                <Icon name="arrowRight" className="size-3.5" />
              </>
            )}
          </li>
        );
      })}
    </ol>
  </nav>
);
