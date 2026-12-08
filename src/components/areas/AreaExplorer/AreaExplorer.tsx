'use client';

import { ReactNode, useRef, useState } from 'react';
import Link from 'next/link';
import { useInView } from 'motion/react';
import { useAutoCycle } from '~/hooks/useAutoCycle';
import { useMotionAllowed } from '~/hooks/useMotionAllowed';
import { TownPoint } from '~/lib/area';
import { cn } from '~/lib/cn';
import { AreaMap } from '../AreaMap';
import { CYCLE_INTERVAL } from '../AreaMap/mapGeometry';

interface AreaExplorerProps {
  centreName: string;
  towns: TownPoint[];
  /* The section's heading and intro, above the list of towns */
  header: ReactNode;
  /* Shown below the list of towns */
  footer?: ReactNode;
  /* Towns with a page of their own, by name: their chips link to it */
  links?: Record<string, string>;
}

/*
 * The map with the list of towns. Pointing at a town in the list finds it on the map; left
 * alone, the map steps through the towns by itself while it's on screen.
 */
export const AreaExplorer = ({ centreName, towns, header, footer, links }: AreaExplorerProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const onScreen = useInView(ref);
  const motionAllowed = useMotionAllowed();
  const [hovered, setHovered] = useState<string>();
  const cycled = useAutoCycle({
    count: towns.length,
    enabled: onScreen && motionAllowed && !hovered,
    interval: CYCLE_INTERVAL
  });
  const active = hovered ?? (motionAllowed ? towns[cycled]?.name : undefined);

  return (
    <div ref={ref} className="grid items-center gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
      <div>
        {header}
        <ul className="mt-10 flex flex-wrap gap-2" aria-label="Towns we cover">
          {[centreName, ...towns.map(town => town.name)].map(name => {
            const chip = cn(
              'block rounded-full border px-4 py-2 text-sm transition-colors duration-200',
              name === active || name === centreName
                ? 'border-brand/60 bg-brand/15 text-text'
                : 'border-line text-muted hover:text-text'
            );
            const href = links?.[name];
            return (
              <li
                key={name}
                onPointerEnter={() => setHovered(name === centreName ? undefined : name)}
                onPointerLeave={() => setHovered(undefined)}>
                {href ? (
                  <Link
                    href={href}
                    onFocus={() => setHovered(name === centreName ? undefined : name)}
                    onBlur={() => setHovered(undefined)}
                    className={cn(chip, 'underline-offset-4 focus-ring hover:underline')}>
                    {name}
                  </Link>
                ) : (
                  <span className={chip}>{name}</span>
                )}
              </li>
            );
          })}
        </ul>
        {footer}
      </div>
      <div>
        <AreaMap centreName={centreName} towns={towns} active={active} />
      </div>
    </div>
  );
};
