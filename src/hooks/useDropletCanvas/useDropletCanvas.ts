'use client';

import { RefObject, useEffect } from 'react';
import { useReducedMotion } from 'motion/react';
import { createField, Field, settleField, step } from '~/lib/droplets';
import { createDropSprite, SPRITE_RADIUS } from './dropSprite';

/* Frames longer than this (a background tab coming back) step as this, so nothing jumps */
const MAX_STEP = 1 / 20;

const draw = ({
  ctx,
  field,
  sprite
}: {
  ctx: CanvasRenderingContext2D;
  field: Field;
  sprite: HTMLCanvasElement;
}) => {
  ctx.clearRect(0, 0, field.width, field.height);

  const half = sprite.width / 2;
  for (const drop of field.drops) {
    if (drop.r <= 0.3) continue;
    const scale = drop.r / SPRITE_RADIUS;
    // Runners stretch a little in the direction they slide
    const stretch = drop.speed > 0 ? 1.18 : 1;
    const w = half * 2 * scale;
    ctx.drawImage(sprite, drop.x - half * scale, drop.y - half * scale * stretch, w, w * stretch);
  }
};

/*
 * Runs the hero's water on a canvas filling `containerRef`. The loop only runs while the hero
 * is on screen and the tab is visible; with reduced motion it draws one still frame.
 */
export const useDropletCanvas = ({
  canvasRef,
  containerRef
}: {
  canvasRef: RefObject<HTMLCanvasElement | null>;
  containerRef: RefObject<HTMLElement | null>;
}) => {
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !container || !ctx) return;

    const sprite = createDropSprite();
    let field = createField({ width: 1, height: 1 });
    let frame = 0;
    let last = 0;
    let onScreen = true;

    const resize = () => {
      const { width, height } = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      field = createField({ width, height });
      if (reducedMotion) draw({ ctx, field: settleField(field), sprite });
    };

    const tick = (now: number) => {
      const dt = last ? Math.min((now - last) / 1000, MAX_STEP) : 0;
      last = now;
      step(field, dt);
      draw({ ctx, field, sprite });
      frame = requestAnimationFrame(tick);
    };

    const start = () => {
      if (reducedMotion || frame || !onScreen || document.hidden) return;
      last = 0;
      frame = requestAnimationFrame(tick);
    };
    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
    };

    const onVisibility = () => (document.hidden ? stop() : start());

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      if (onScreen) start();
      else stop();
    });
    visibilityObserver.observe(container);
    document.addEventListener('visibilitychange', onVisibility);
    resize();
    start();

    return () => {
      stop();
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [canvasRef, containerRef, reducedMotion]);
};
