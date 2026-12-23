import { createField, settleField } from '~/lib/droplets';
import { createFieldPainter } from './drawField';

const setUp = () => {
  const ctx = {
    save: vi.fn(),
    restore: vi.fn(),
    beginPath: vi.fn(),
    rect: vi.fn(),
    clip: vi.fn(),
    clearRect: vi.fn(),
    drawImage: vi.fn()
  };
  const paint = createFieldPainter({
    ctx: ctx as unknown as CanvasRenderingContext2D,
    sprite: { width: 120 } as HTMLCanvasElement,
    dpr: 2
  });
  return { ctx, paint, field: settleField(createField({ width: 800, height: 600 })) };
};

describe('createFieldPainter', () => {
  it('draws every bead at first, then nothing while they sit still', () => {
    const { ctx, paint, field } = setUp();
    paint(field);
    expect(ctx.drawImage).toHaveBeenCalledTimes(field.drops.length);
    paint(field);
    expect(ctx.drawImage).toHaveBeenCalledTimes(field.drops.length);
  });

  it('repaints only around a bead that moves: where it was and where it is', () => {
    const { ctx, paint, field } = setUp();
    paint(field);
    vi.clearAllMocks();
    field.drops[0].y += 5;
    paint(field);
    expect(ctx.rect).toHaveBeenCalledTimes(2);
    expect(ctx.drawImage.mock.calls.length).toBeLessThan(field.drops.length / 4);
    expect(ctx.drawImage).toHaveBeenCalled();
  });
});
