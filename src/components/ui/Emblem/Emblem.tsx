import { useId } from 'react';
import { cn } from '~/lib/cn';
import {
  D_PATH,
  EMBLEM_VIEWBOX,
  GLINT,
  GLINT_SPIKES,
  PURPLE_STOPS,
  SILVER_STOPS,
  spikePath,
  SWOOSH_PATH
} from './emblemPaths';

interface EmblemProps {
  className?: string;
  glint?: boolean;
  /* Accessible name; leave out when the emblem sits next to the business name */
  title?: string;
}

/*
 * The vector Defiance emblem: crisp at any size, for the header, footer and icons. The hero
 * shows the full-resolution render instead (`EMBLEM_IMAGE`).
 */
export const Emblem = ({ className, glint = true, title }: EmblemProps) => {
  const id = `em${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
  return (
    <svg
      viewBox={EMBLEM_VIEWBOX}
      overflow="visible"
      className={cn('h-auto', className)}
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}>
      <defs>
        <linearGradient id={`${id}-silver`} x1="0" y1="1" x2="0.85" y2="0.05">
          {SILVER_STOPS.map(stop => (
            <stop key={stop.offset} offset={stop.offset} stopColor={stop.color} />
          ))}
        </linearGradient>
        <linearGradient id={`${id}-purple`} x1="0.3" y1="0" x2="0.5" y2="1">
          {PURPLE_STOPS.map(stop => (
            <stop key={stop.offset} offset={stop.offset} stopColor={stop.color} />
          ))}
        </linearGradient>
        {glint && (
          <>
            <radialGradient id={`${id}-bloom`}>
              <stop offset="0" stopColor="#fff" />
              <stop offset="0.12" stopColor="#f3e2ff" stopOpacity="0.95" />
              <stop offset="0.35" stopColor="#c46bff" stopOpacity="0.55" />
              <stop offset="1" stopColor="#a000f5" stopOpacity="0" />
            </radialGradient>
            <linearGradient id={`${id}-spike`} x1="-1" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#b45cff" stopOpacity="0" />
              <stop offset="0.38" stopColor="#e2b8ff" stopOpacity="0.8" />
              <stop offset="0.5" stopColor="#fff" />
              <stop offset="0.62" stopColor="#e2b8ff" stopOpacity="0.8" />
              <stop offset="1" stopColor="#b45cff" stopOpacity="0" />
            </linearGradient>
          </>
        )}
      </defs>
      <path d={SWOOSH_PATH} fill={`url(#${id}-purple)`} />
      <path d={D_PATH} fill={`url(#${id}-silver)`} />
      {glint && (
        <g transform={`translate(${GLINT.x} ${GLINT.y})`}>
          <circle r="80" fill={`url(#${id}-bloom)`} />
          {GLINT_SPIKES.map(spike => (
            <path
              key={spike.angle}
              d={spikePath(spike)}
              fill={`url(#${id}-spike)`}
              transform={`rotate(${spike.angle})`}
            />
          ))}
          <circle r="7" fill="#fff" />
        </g>
      )}
    </svg>
  );
};
