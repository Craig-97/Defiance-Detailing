'use client';

import { KeyboardEvent, PointerEvent, useEffect, useRef } from 'react';
import {
  animate,
  AnimationPlaybackControls,
  useInView,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useTransform
} from 'motion/react';
import { COMPARE_SPRING, INSTANT } from '~/constants/motion';
import {
  beforeClipPath,
  compareValueText,
  percentFromPointer,
  positionForKey
} from '~/lib/compare';

interface Options {
  /* Start position, percent from the left */
  initial?: number;
  /* Sweep the handle once when the slider first scrolls into view, to show it moves */
  hint?: boolean;
}

/* A touch has to travel this far sideways before it counts as a drag rather than a tap */
const TOUCH_SLOP = 6;

/*
 * The compare slider's state and input handling. The position lives in a motion value, so
 * dragging never re-renders React: the clip path, the handle and the labels all derive from it,
 * and the slider's ARIA value is written straight to the handle.
 *
 * Mouse and pen: press anywhere to spring there, then drag. Touch: swipe sideways to drag (the
 * page still scrolls vertically) or tap to spring there. Keyboard: arrows, Page Up/Down, Home, End.
 */
export const useCompareSlider = ({ initial = 50, hint = false }: Options = {}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const handleRef = useRef<HTMLDivElement>(null);
  const position = useMotionValue(initial);
  const reducedMotion = useReducedMotion();

  const animation = useRef<AnimationPlaybackControls | null>(null);
  const drag = useRef<{ id: number; startX: number; touch: boolean; moved: boolean } | null>(null);
  const interacted = useRef(false);

  const clipPath = useTransform(position, beforeClipPath);
  const handleX = useTransform(position, value => `${value}%`);
  const beforeLabelOpacity = useTransform(position, [4, 22], [0, 1]);
  const afterLabelOpacity = useTransform(position, [78, 96], [1, 0]);

  useMotionValueEvent(position, 'change', value => {
    handleRef.current?.setAttribute('aria-valuenow', String(Math.round(value)));
    handleRef.current?.setAttribute('aria-valuetext', compareValueText(value));
  });

  const springTo = (target: number) => {
    animation.current?.stop();
    animation.current = animate(position, target, reducedMotion ? INSTANT : COMPARE_SPRING);
  };

  const jumpTo = (target: number) => {
    animation.current?.stop();
    position.set(target);
  };

  const pointerPercent = (clientX: number) => {
    const box = containerRef.current?.getBoundingClientRect();
    return box ? percentFromPointer(clientX, box) : position.get();
  };

  const inView = useInView(containerRef, { once: true, amount: 0.6 });
  useEffect(() => {
    if (!inView || !hint || reducedMotion || interacted.current) return;
    animation.current = animate(position, [initial, initial + 18, initial - 16, initial], {
      duration: 2.4,
      times: [0, 0.32, 0.7, 1],
      ease: 'easeInOut',
      delay: 0.35
    });
    return () => animation.current?.stop();
  }, [inView, hint, reducedMotion, position, initial]);

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0) return;
    interacted.current = true;
    const touch = event.pointerType === 'touch';
    drag.current = { id: event.pointerId, startX: event.clientX, touch, moved: false };
    event.currentTarget.setPointerCapture(event.pointerId);
    // A mouse press springs straight there; a touch waits to see if it's a swipe or a scroll
    if (!touch) springTo(pointerPercent(event.clientX));
  };

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const current = drag.current;
    if (!current || current.id !== event.pointerId) return;
    if (current.touch && !current.moved && Math.abs(event.clientX - current.startX) < TOUCH_SLOP) {
      return;
    }
    current.moved = true;
    jumpTo(pointerPercent(event.clientX));
  };

  const endDrag = (event: PointerEvent<HTMLDivElement>) => {
    const current = drag.current;
    if (!current || current.id !== event.pointerId) return;
    // A tap that never moved springs to where it landed
    if (current.touch && !current.moved && event.type === 'pointerup') {
      springTo(pointerPercent(event.clientX));
    }
    drag.current = null;
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const next = positionForKey(event.key, { value: position.get(), shift: event.shiftKey });
    if (next === undefined) return;
    event.preventDefault();
    interacted.current = true;
    springTo(next);
  };

  return {
    containerRef,
    handleRef,
    clipPath,
    handleX,
    beforeLabelOpacity,
    afterLabelOpacity,
    initialValue: Math.round(initial),
    initialValueText: compareValueText(initial),
    containerProps: {
      onPointerDown,
      onPointerMove,
      onPointerUp: endDrag,
      onPointerCancel: endDrag
    },
    onKeyDown
  };
};
