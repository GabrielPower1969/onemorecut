import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, FONT} from './tokens';
import {ramp} from './time';
import {subRun, Sub} from './subrun';

/**
 * Broadcast chrome for a 1080x1920 talking-head film: one full-width translucent subtitle band and a chapter strip
 * under it. Plain white subtitles; the cards carry the emphasis. Keep the speaker's mouth at least 60 px above BAND.top.
 */
export const BAND = {top: 1392, h: 152}, BAR = {top: 1392 + 152, h: 54};
export type Chapter = {name: string; from: number; to: number};

export const SubBand: React.FC<{subs: Sub[]; format?: (s: string) => string}> = ({subs, format = s => s}) => {
  const f = useCurrentFrame();
  const run = subRun(subs, f);
  const text = run ? format(run.line.sub) : '';
  const size = text.length > 30 ? 42 : text.length > 16 ? 46 : 52;
  return <div style={{position: 'absolute', left: 0, right: 0, top: BAND.top, height: BAND.h, zIndex: 20, opacity: run ? run.box : 0,
    background: 'linear-gradient(180deg, rgba(7,30,55,.58) 0%, rgba(7,30,55,.70) 100%)', borderTop: '1px solid rgba(255,255,255,.10)'}}>
    {run && <div style={{position: 'absolute', left: 40, right: 40, top: 0, bottom: 0, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
      <div style={{fontFamily: FONT, fontSize: size, fontWeight: 800, lineHeight: 1.25, letterSpacing: 1, color: C.white, textAlign: 'center', textWrap: 'balance',
        textShadow: '0 2px 8px rgba(0,0,0,.45)', opacity: run.text} as React.CSSProperties}>{text}</div>
    </div>}
  </div>;
};

/** Chapter strip: the previous, current and next chapter; the current one fills with the accent as it plays. */
export const ChapterBar: React.FC<{chapters: Chapter[]}> = ({chapters}) => {
  const f = useCurrentFrame();
  const i = Math.max(0, chapters.findIndex(c => f >= c.from && f < c.to)); const cur = chapters[i];
  if (!cur) return null;
  const k = Math.min(1, Math.max(0, (f - cur.from) / Math.max(1, cur.to - cur.from)));
  const cell = (c: Chapter | undefined, on: boolean, key: string) => <div key={key} style={{flex: on ? 1.5 : 1, position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center',
    borderLeft: key !== 'p' ? '1px solid rgba(255,255,255,.16)' : undefined, fontSize: on ? 31 : 25, fontWeight: on ? 800 : 600, color: on ? C.white : 'rgba(214,232,250,.55)',
    whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', padding: '0 12px'}}>
    {c?.name || ''}
    {on && <div style={{position: 'absolute', left: 0, bottom: 0, height: 4, width: `${k * 100}%`, background: C.accent}} />}
  </div>;
  return <div style={{position: 'absolute', left: 0, right: 0, top: BAR.top, height: BAR.h, zIndex: 20, display: 'flex', fontFamily: FONT, background: 'rgba(5,18,34,.82)', opacity: ramp(f, 0, 10)}}>
    {cell(chapters[i - 1], false, 'p')}{cell(cur, true, 'c')}{cell(chapters[i + 1], false, 'n')}
  </div>;
};
