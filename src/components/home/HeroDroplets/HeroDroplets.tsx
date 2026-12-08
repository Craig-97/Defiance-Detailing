'use client';

import { useRef } from 'react';
import { useDropletCanvas } from '~/hooks/useDropletCanvas';

/*
 * The hero's water layer: beads form on the "paint" and now and then one runs down it.
 * Decorative, so hidden from assistive tech. Fainter behind the headline so the copy stays
 * easy to read.
 */
export const HeroDroplets = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useDropletCanvas({ canvasRef, containerRef });

  return (
    <div ref={containerRef} className="absolute inset-0" aria-hidden>
      <canvas
        ref={canvasRef}
        className="size-full [mask-image:linear-gradient(100deg,rgb(0_0_0/0.35)_10%,black_55%)] max-lg:[mask-image:linear-gradient(180deg,black_0%,rgb(0_0_0/0.3)_55%,rgb(0_0_0/0.6)_100%)]"
      />
    </div>
  );
};
