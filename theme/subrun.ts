import {ramp} from './time';

export type Sub = {start: number; end: number; sub: string};
const GAP = 10;
/**
 * Subtitle state that does not blink: while lines follow each other with a gap under GAP frames they form one run.
 * The band stays up for the whole run and only the text changes; it fades in at the start of a run and out at its end.
 */
export const subRun = <T extends Sub>(lines: T[], f: number): {line: T; box: number; text: number} | null => {
  let i = -1;
  for (let k = 0; k < lines.length; k++) {
    const next = lines[k + 1]; const holdTo = next && next.start - lines[k].end < GAP ? next.start : lines[k].end + 3;
    if (f >= lines[k].start && f < holdTo) { i = k; break; }
  }
  if (i < 0) return null;
  let a = i; while (a > 0 && lines[a].start - lines[a - 1].end < GAP) a--;
  let b = i; while (b < lines.length - 1 && lines[b + 1].start - lines[b].end < GAP) b++;
  const line = lines[i];
  const box = ramp(f, lines[a].start - 1, lines[a].start + 6) * (1 - ramp(f, lines[b].end + 3, lines[b].end + 11));
  const text = i === a ? 1 : .35 + .65 * ramp(f, line.start - 1, line.start + 3);
  return {line, box, text};
};
