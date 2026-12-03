import React from 'react';
import {AbsoluteFill, OffthreadVideo, staticFile, useCurrentFrame, interpolate, Easing} from 'remotion';
import {C} from './tokens';

/**
 * Vertical layout for a talk with slides (16:9 screen + speaker) — the 访谈节目 look, not a corner picture-in-picture.
 * The speaker fills the width of the lower half; the 16:9 slide sits as a card above the head. When the speaker is
 * off (`on` = 0) the slide card drops to the middle and grows. Subtitles go in the band at y≈1392, which is below
 * the speaker's chin: keep CAM.top + CAM.h - 240 above 1392 - 60.
 *
 * `on(frame)` returns 0..1: ease it over ~16 frames when the speaker comes and goes (see `pipRamp`).
 */
export const CAM = {top: 580, h: 780};

export const pipRamp = (keys: {at: number; on: boolean}[], f: number) => {
  let i = 0; for (let k = 0; k < keys.length; k++) if (f >= keys[k].at) i = k;
  const p = keys[Math.max(0, i - 1)].on ? 1 : 0, n = keys[i].on ? 1 : 0;
  return p + (n - p) * interpolate(f, [keys[i].at, keys[i].at + 16], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic)});
};

export const SlideOverSpeaker: React.FC<{cam: string; on: number; children: React.ReactNode; camPos?: string}> = ({cam, on, children, camPos = '50% 30%'}) => {
  const f = useCurrentFrame(), z = 1.02 + .02 * Math.sin(f / 240);
  const w = 1008 + (900 - 1008) * on, top = 560 + (150 - 560) * on, h = w * 9 / 16;
  return <AbsoluteFill style={{background: C.deep}}>
    {on > .01 && <AbsoluteFill style={{opacity: on}}>
      <div style={{position: 'absolute', left: 0, top: CAM.top, width: 1080, height: CAM.h, overflow: 'hidden'}}>
        <OffthreadVideo src={staticFile(cam)} muted style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: camPos, transform: `scale(${z})`, transformOrigin: '50% 70%'}} />
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: CAM.top - 2, height: 260, background: `linear-gradient(180deg, ${C.deep} 0%, rgba(7,30,55,0) 100%)`}} />
      <div style={{position: 'absolute', left: 0, right: 0, top: CAM.top + CAM.h - 240, height: 1920, background: `linear-gradient(180deg, rgba(7,30,55,0) 0%, ${C.deep} 30%)`}} />
    </AbsoluteFill>}
    <div style={{position: 'absolute', left: (1080 - w) / 2, top, width: w, height: h, borderRadius: 18, overflow: 'hidden', zIndex: 2,
      boxShadow: '0 24px 60px rgba(0,0,0,.55)', border: `1px solid ${C.line}`}}>
      <div style={{width: 1920, height: 1080, transform: `scale(${w / 1920})`, transformOrigin: '0 0'}}>{children}</div>
    </div>
  </AbsoluteFill>;
};
