/*
 * The hero's water simulation, as pure functions over a plain state object: beads form on the
 * "paint", and now and then a big bead runs down the panel, sweeping up the small ones in
 * its path, the way water sheets off a coated car. The canvas hook draws it; nothing here touches the DOM.
 */

export interface Drop {
  x: number;
  y: number;
  /* Current and full-grown radius, in CSS pixels */
  r: number;
  target: number;
  /* Seconds until it starts to form (beads appear over time, not all at once) */
  delay: number;
  /* Swept up by a runner: shrinks away, then respawns elsewhere */
  absorbed: boolean;
  /* Sliding down the panel, in pixels per second (0 for a still bead) */
  speed: number;
}

export interface Field {
  width: number;
  height: number;
  drops: Drop[];
  /* Seconds until the next runner sets off */
  nextRunner: number;
  /* The seeded random source, so a field is reproducible in tests */
  seed: number;
}

const GROW_RATE = 9; // px of radius per second while forming
const RUNNER_INTERVAL = [2.2, 4.5] as const;

/* A small seeded generator (Park-Miller): a field built from the same seed is the same field */
export const random = (field: Field) => {
  field.seed = (field.seed * 16807) % 2147483647;
  return (field.seed - 1) / 2147483646;
};

/* Mostly small beads, some medium, the odd big one, like water on a sealed panel */
const beadRadius = (field: Field) => {
  const roll = random(field);
  if (roll < 0.7) return 1.4 + random(field) * 2.4;
  if (roll < 0.95) return 3.8 + random(field) * 3.2;
  return 7 + random(field) * 4;
};

/* How many beads fit: one per ~2600px², fewer on small screens so phones stay smooth */
export const dropCount = (width: number, height: number) =>
  Math.round(Math.min(900, (width * height) / (width < 768 ? 4200 : 2600)));

const newDrop = (field: Field, delay: number): Drop => ({
  x: random(field) * field.width,
  y: random(field) * field.height,
  r: 0,
  target: beadRadius(field),
  delay,
  absorbed: false,
  speed: 0
});

export const createField = ({
  width,
  height,
  seed = 7
}: {
  width: number;
  height: number;
  seed?: number;
}): Field => {
  const field: Field = { width, height, drops: [], nextRunner: 1.5, seed };
  const count = dropCount(width, height);
  for (let i = 0; i < count; i++) field.drops.push(newDrop(field, random(field) * 2.5));
  return field;
};

/* Every bead fully formed, for reduced motion: a still frame instead of an animation */
export const settleField = (field: Field) => {
  for (const drop of field.drops) {
    drop.delay = 0;
    drop.r = drop.target;
  }
  return field;
};

const startRunner = (field: Field) => {
  const candidates = field.drops.filter(
    drop => !drop.absorbed && drop.speed === 0 && drop.r > 4 && drop.y < field.height * 0.6
  );
  if (candidates.length === 0) return;
  const runner = candidates[Math.floor(random(field) * candidates.length)];
  runner.speed = 60 + random(field) * 70;
};

/* Advances the field by `dt` seconds */
export const step = (field: Field, dt: number) => {
  const respawn: number[] = [];

  field.drops.forEach((drop, index) => {
    if (drop.delay > 0) {
      drop.delay -= dt;
      return;
    }
    if (drop.absorbed) {
      drop.r -= GROW_RATE * 3 * dt;
      if (drop.r <= 0) respawn.push(index);
      return;
    }
    if (drop.r < drop.target) drop.r = Math.min(drop.target, drop.r + GROW_RATE * dt);

    if (drop.speed > 0) {
      drop.y += drop.speed * dt;
      drop.x += Math.sin(drop.y * 0.03) * 12 * dt;
      // Sweep up the small beads it runs into, growing as it goes
      for (const other of field.drops) {
        if (other === drop || other.absorbed || other.speed > 0 || other.r === 0) continue;
        const gap = drop.r + other.r;
        if (Math.abs(other.x - drop.x) < gap && Math.abs(other.y - drop.y) < gap) {
          drop.target = Math.min(14, Math.hypot(drop.target, other.r));
          other.absorbed = true;
          other.r = 0;
        }
      }
      if (drop.y - drop.r > field.height) respawn.push(index);
    }
  });

  // Gone beads come back as new ones somewhere else, forming slowly
  for (const index of respawn) field.drops[index] = newDrop(field, 0.6 + random(field) * 2.5);

  field.nextRunner -= dt;
  if (field.nextRunner <= 0) {
    startRunner(field);
    const [min, max] = RUNNER_INTERVAL;
    field.nextRunner = min + random(field) * (max - min);
  }
  return field;
};
