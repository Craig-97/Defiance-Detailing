'use client';

import { useEffect, useId, useRef } from 'react';
import Image from 'next/image';
import { motion, useInView, useMotionValue, useSpring, useTransform } from 'motion/react';
import { D_PATH, EMBLEM_IMAGE, EMBLEM_IMAGE_GLINT, GLINT_SPIKES, spikePath } from '~/components/ui';
import { EMBLEM_DRAW_EASE, INSTANT } from '~/constants/motion';
import { useMotionAllowed } from '~/hooks/useMotionAllowed';
import {
  EMBLEM_IMAGE_VIEWBOX,
  GLINT_FLARE,
  SHEEN_LOOP,
  TILT_SPRING,
  TWINKLE_LOOP,
  UNITS_TO_IMAGE
} from './emblemOverlay';

/*
 * The full-resolution emblem, with its real water beads. The image is server HTML and a CSS
 * entrance wipes it in from the swoosh's tail before hydration (it can be the LCP). On top,
 * Motion adds light: a sheen that crosses the metal D, the glint flaring and then twinkling, and
 * a tilt towards the pointer. Reduced motion leaves the image finished and still.
 */
export const HeroEmblem = () => {
  const id = `hero${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
  const motionAllowed = useMotionAllowed();
  const ref = useRef<HTMLDivElement>(null);
  // The looping light only runs while it can be seen
  const inView = useInView(ref);

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const rotateY = useSpring(useTransform(pointerX, [-1, 1], [-8, 8]), TILT_SPRING);
  const rotateX = useSpring(useTransform(pointerY, [-1, 1], [6, -6]), TILT_SPRING);

  useEffect(() => {
    if (!motionAllowed || !window.matchMedia('(pointer: fine)').matches) return;
    const onMove = (event: PointerEvent) => {
      pointerX.set((event.clientX / window.innerWidth) * 2 - 1);
      pointerY.set((event.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [motionAllowed, pointerX, pointerY]);

  return (
    <div ref={ref} className="relative [perspective:1200px]">
      {/* Purple light pooling behind the emblem */}
      <div className="absolute inset-[14%] -z-10 glow-breathe rounded-full bg-brand/25 blur-[90px]" />
      <motion.div className="relative" style={{ rotateX, rotateY }}>
        <div className="emblem-in">
          <Image
            src={EMBLEM_IMAGE}
            alt=""
            preload
            quality={85}
            sizes="(min-width: 1280px) 34rem, (min-width: 1024px) 40vw, (min-width: 640px) 24rem, 19rem"
            className="h-auto w-full select-none"
            draggable={false}
          />
        </div>

        {motionAllowed && (
          <>
            {/* The sheen: a band of light crossing the D's metal, once on arrival then every 7s */}
            <svg
              viewBox={EMBLEM_IMAGE_VIEWBOX}
              className="pointer-events-none absolute inset-0 size-full mix-blend-screen"
              aria-hidden>
              <defs>
                <clipPath id={`${id}-letter`}>
                  <path d={D_PATH} transform={UNITS_TO_IMAGE} />
                </clipPath>
                <linearGradient id={`${id}-sheen`} x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0" stopColor="#fff" stopOpacity="0" />
                  <stop offset="0.5" stopColor="#fff" stopOpacity="0.5" />
                  <stop offset="1" stopColor="#fff" stopOpacity="0" />
                </linearGradient>
              </defs>
              <g clipPath={`url(#${id}-letter)`}>
                <motion.rect
                  x="-200"
                  y="300"
                  width="360"
                  height="1100"
                  fill={`url(#${id}-sheen)`}
                  transform="skewX(-24)"
                  initial={{ x: 0 }}
                  animate={inView ? { x: [0, 2400] } : { x: 0 }}
                  transition={inView ? SHEEN_LOOP : INSTANT}
                />
              </g>
            </svg>

            {/* The glint flaring as the wipe reaches it, then twinkling */}
            <div
              className="pointer-events-none absolute aspect-square -translate-1/2 mix-blend-screen"
              style={{
                left: `${EMBLEM_IMAGE_GLINT.x}%`,
                top: `${EMBLEM_IMAGE_GLINT.y}%`,
                width: `${GLINT_FLARE.widthPercent}%`
              }}>
              <motion.svg
                viewBox={GLINT_FLARE.viewBox}
                className="size-full"
                aria-hidden
                initial={{ opacity: 0, scale: 0.2, rotate: -40 }}
                animate={{ opacity: [0, 1, 0.75], scale: [0.2, 1.15, 1], rotate: 0 }}
                transition={{ duration: 0.9, ease: EMBLEM_DRAW_EASE, delay: 0.95 }}>
                <defs>
                  <radialGradient id={`${id}-bloom`}>
                    <stop offset="0" stopColor="#fff" />
                    <stop offset="0.14" stopColor="#f3e2ff" stopOpacity="0.85" />
                    <stop offset="0.4" stopColor="#c46bff" stopOpacity="0.35" />
                    <stop offset="1" stopColor="#a000f5" stopOpacity="0" />
                  </radialGradient>
                  <linearGradient id={`${id}-spike`} x1="-1" y1="0" x2="1" y2="0">
                    <stop offset="0" stopColor="#b45cff" stopOpacity="0" />
                    <stop offset="0.4" stopColor="#e2b8ff" stopOpacity="0.7" />
                    <stop offset="0.5" stopColor="#fff" />
                    <stop offset="0.6" stopColor="#e2b8ff" stopOpacity="0.7" />
                    <stop offset="1" stopColor="#b45cff" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <motion.g
                  animate={
                    inView
                      ? { scale: [1, 1.3, 1], rotate: [0, 12, 0], opacity: [0.8, 1, 0.8] }
                      : { scale: 1, rotate: 0, opacity: 0.8 }
                  }
                  transition={inView ? TWINKLE_LOOP : INSTANT}>
                  <circle r={GLINT_FLARE.bloom} fill={`url(#${id}-bloom)`} />
                  {GLINT_SPIKES.map(spike => (
                    <path
                      key={spike.angle}
                      d={spikePath(spike)}
                      fill={`url(#${id}-spike)`}
                      transform={`rotate(${spike.angle})`}
                    />
                  ))}
                </motion.g>
              </motion.svg>
            </div>
          </>
        )}
      </motion.div>
    </div>
  );
};
