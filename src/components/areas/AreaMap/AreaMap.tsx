'use client';

import { useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { TownPoint } from '~/lib/area';
import {
  DISC_INSET,
  MARK,
  DOT_SPRING,
  MAP_RADIUS,
  MAP_VIEWBOX,
  RINGS,
  RIPPLE_DELAY_PER_MILE
} from './mapGeometry';

interface AreaMapProps {
  centreName: string;
  towns: TownPoint[];
  /* The town to label and light up, if any */
  active?: string;
}

/*
 * The service area to scale: rings every five miles out to the service radius, and each town at
 * its real bearing and distance from the centre. Towns pop in nearest first as it scrolls into
 * view, a radar sweep turns, and the active town is labelled. Decorative: the town names are
 * listed as text beside it.
 */
export const AreaMap = ({ centreName, towns, active }: AreaMapProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -15% 0px' });

  return (
    <div
      ref={ref}
      aria-hidden
      className="relative mx-auto aspect-square w-full max-w-[34rem] select-none">
      {/* Radar sweep: a conic wedge of light turning over the disc */}
      <div className="absolute overflow-hidden rounded-full" style={{ inset: DISC_INSET }}>
        <div className="absolute inset-0 radar-sweep rounded-full bg-[conic-gradient(from_0deg,transparent_0deg,transparent_300deg,rgb(160_0_245/0.05)_320deg,rgb(194_102_255/0.32)_360deg)]" />
      </div>

      <svg viewBox={MAP_VIEWBOX} className="absolute inset-0 size-full overflow-visible">
        <defs>
          <radialGradient id="area-disc">
            <stop offset="0" stopColor="#a000f5" stopOpacity="0.2" />
            <stop offset="0.7" stopColor="#a000f5" stopOpacity="0.06" />
            <stop offset="1" stopColor="#a000f5" stopOpacity="0.12" />
          </radialGradient>
        </defs>

        <circle r={MAP_RADIUS} fill="url(#area-disc)" />
        <path
          d={`M${-MAP_RADIUS} 0H${MAP_RADIUS}M0 ${-MAP_RADIUS}V${MAP_RADIUS}`}
          stroke="rgb(255 255 255 / 0.07)"
          strokeWidth={MARK.line}
        />
        {RINGS.map(ring => {
          const outer = ring === MAP_RADIUS;
          return (
            <g key={ring}>
              <motion.circle
                r={ring}
                fill="none"
                stroke={outer ? 'rgb(194 102 255 / 0.4)' : 'rgb(255 255 255 / 0.14)'}
                strokeWidth={outer ? MARK.line * 1.6 : MARK.line}
                strokeDasharray={outer ? undefined : '0.22 0.22'}
                initial={{ pathLength: 0 }}
                animate={inView ? { pathLength: 1 } : undefined}
                transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: ring * 0.05 }}
              />
              <text
                x={0.25}
                y={ring - 0.2}
                fontSize={MARK.ringLabel}
                fill="#7b7b86"
                className="font-display font-semibold tracking-[0.1em] uppercase">
                {ring} mi
              </text>
            </g>
          );
        })}

        {towns.map(town => {
          const isActive = town.name === active;
          return (
            <g key={town.name} transform={`translate(${town.east} ${-town.north})`}>
              <motion.g
                initial={{ opacity: 0, scale: 0 }}
                animate={inView ? { opacity: 1, scale: 1 } : undefined}
                transition={{ ...DOT_SPRING, delay: 0.3 + town.distance * RIPPLE_DELAY_PER_MILE }}>
                <motion.circle
                  r={MARK.dot}
                  initial={false}
                  animate={{ scale: isActive ? 1.7 : 1 }}
                  transition={DOT_SPRING}
                  fill={isActive ? '#c266ff' : '#c9c9d1'}
                />
              </motion.g>
              <motion.text
                x={0.5}
                y={0.22}
                fontSize={MARK.label}
                fill="#f5f5f5"
                stroke="#060607"
                strokeWidth={MARK.halo}
                paintOrder="stroke"
                className="font-display font-semibold"
                initial={false}
                animate={{ opacity: isActive ? 1 : 0, x: isActive ? 0 : -0.25 }}
                transition={{ duration: 0.25, ease: 'easeOut' }}>
                {town.name}
              </motion.text>
            </g>
          );
        })}

        {/* The centre: base town, pinging */}
        <circle r={MARK.centre} fill="#a000f5" className="ping" />
        <circle r={MARK.centre} fill="#c266ff" stroke="#fff" strokeWidth={MARK.line * 2} />
        <text
          y={1.15}
          textAnchor="middle"
          fontSize={MARK.label * 1.1}
          fill="#f5f5f5"
          stroke="#060607"
          strokeWidth={MARK.halo}
          paintOrder="stroke"
          className="font-display font-semibold">
          {centreName}
        </text>
      </svg>
    </div>
  );
};
