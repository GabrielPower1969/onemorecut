import {interpolate, spring, Easing} from 'remotion';

export const FPS = 30;
/** A springy 0 -> 1 that starts at frame `at`. */
export const pop = (f: number, at: number, cfg: Record<string, number> = {}) =>
  spring({frame: f - at, fps: FPS, config: {damping: 15, mass: .7, stiffness: 130, ...cfg}});
/** 0 -> 1 between frames a and b, clamped, eased. */
export const ramp = (f: number, a: number, b: number, from = 0, to = 1, ease: (t: number) => number = Easing.bezier(.22, .9, .3, 1)) =>
  interpolate(f, [a, b], [from, to], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease});
export const inOut = Easing.bezier(.65, 0, .35, 1);
