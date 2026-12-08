/*
 * The line the timeline draws to: 60% of the way down the viewport. The line's tip sits on it
 * and a step lights up as it crosses it, so the two always agree.
 */
export const DRAW_LINE = '60%';

/* useInView's margin for the same line: the viewport's bottom 40% doesn't count */
export const DRAW_LINE_MARGIN = '0px 0px -40% 0px';
