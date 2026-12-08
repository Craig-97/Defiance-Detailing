/*
 * One water bead, drawn once at high resolution and stamped for every drop: a soft shadow below
 * right, a near-clear body darker at the rim, a bright highlight top left and a caustic crescent
 * bottom right, where light focuses through the water.
 */
export const SPRITE_RADIUS = 48;

export const createDropSprite = () => {
  const size = SPRITE_RADIUS * 2 + 24;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return canvas;
  const c = size / 2;
  const r = SPRITE_RADIUS;

  // Shadow, offset down and right
  ctx.fillStyle = 'rgba(0, 0, 0, 0.55)';
  ctx.filter = 'blur(4px)';
  ctx.beginPath();
  ctx.ellipse(c + r * 0.14, c + r * 0.2, r * 0.98, r * 0.92, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.filter = 'none';

  // Body: clear in the middle, darker and slightly purple at the rim
  const body = ctx.createRadialGradient(c - r * 0.25, c - r * 0.3, r * 0.1, c, c, r);
  body.addColorStop(0, 'rgba(255, 255, 255, 0.10)');
  body.addColorStop(0.65, 'rgba(120, 110, 140, 0.10)');
  body.addColorStop(0.92, 'rgba(10, 8, 14, 0.55)');
  body.addColorStop(1, 'rgba(200, 190, 220, 0.35)');
  ctx.fillStyle = body;
  ctx.beginPath();
  ctx.arc(c, c, r, 0, Math.PI * 2);
  ctx.fill();

  // Caustic: light focused through the bead, bottom right
  ctx.strokeStyle = 'rgba(235, 220, 255, 0.55)';
  ctx.lineWidth = r * 0.12;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(c, c, r * 0.68, Math.PI * 0.1, Math.PI * 0.6);
  ctx.stroke();

  // Specular highlight, top left
  const spec = ctx.createRadialGradient(
    c - r * 0.38,
    c - r * 0.42,
    0,
    c - r * 0.38,
    c - r * 0.42,
    r * 0.32
  );
  spec.addColorStop(0, 'rgba(255, 255, 255, 1)');
  spec.addColorStop(0.5, 'rgba(255, 255, 255, 0.55)');
  spec.addColorStop(1, 'rgba(255, 255, 255, 0)');
  ctx.fillStyle = spec;
  ctx.beginPath();
  ctx.arc(c - r * 0.38, c - r * 0.42, r * 0.32, 0, Math.PI * 2);
  ctx.fill();

  return canvas;
};
