import React from 'react';
import {AbsoluteFill, Img, Loop, OffthreadVideo, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {C, FONT} from './tokens';
import {pop, ramp, inOut} from './time';

/**
 * The stage of a vertical talking-head film. The speaker is the picture: centre and large, his own room behind him.
 * - Camera: each beat gets a framing (wide, close, mid, closer), reached in 9 eased frames, then a slow drift.
 *   The zoom grows around the mouth, so a close-up never pushes the mouth down into the subtitles.
 * - Card: frosted glass above the head, in front of the speaker, with points that pop in as they are said.
 * - Roll: an event photo or clip over the speaker for a line or two; his voice carries on (media always muted).
 * - JoinCard: a full-frame chapter card over the join of two takes, so the end of a take (a raised hand) is never seen.
 */

export const Glass: React.FC<{style?: React.CSSProperties; children: React.ReactNode}> = ({style, children}) =>
  <div style={{background: 'linear-gradient(160deg, rgba(255,255,255,.20) 0%, rgba(255,255,255,.07) 100%)', backdropFilter: 'blur(26px) saturate(1.25)',
    border: '1.5px solid rgba(255,255,255,.30)', borderRadius: 36, boxShadow: '0 30px 80px rgba(2,12,26,.40), inset 0 1px 0 rgba(255,255,255,.40)', ...style}}>{children}</div>;

/** Enter at `at`, leave after `out`: fade, rise, un-blur. */
export const In: React.FC<{at: number; out: number; x?: number; y?: number; style?: React.CSSProperties; children: React.ReactNode}> = ({at, out, x = 0, y = 30, style, children}) => {
  const f = useCurrentFrame(); if (f < at - 1 || f > out + 12) return null;
  const p = pop(f, at), o = ramp(f, out, out + 10);
  return <div style={{...style, opacity: Math.min(1, p * 1.3) * (1 - o), transform: `translate(${x * (1 - p)}px, ${y * (1 - p) - o * 14}px) scale(${.92 + .08 * p})`, filter: p < .85 ? `blur(${(1 - p) * 8}px)` : undefined}}>{children}</div>;
};

export type Tone = 'glass' | 'blue' | 'accent' | 'light';
export const Chip: React.FC<{text: string; tone?: Tone; n?: number}> = ({text, tone = 'glass', n}) => {
  const bg = tone === 'blue' ? C.blue : tone === 'accent' ? C.accent : tone === 'light' ? 'rgba(255,255,255,.92)' : 'rgba(255,255,255,.14)';
  return <div style={{padding: '12px 24px', fontSize: 36, fontWeight: 800, display: 'flex', alignItems: 'center', gap: 12, borderRadius: 999, background: bg,
    color: tone === 'light' ? C.night : C.white, border: tone === 'glass' ? '1.5px solid rgba(255,255,255,.26)' : 'none'}}>
    {n !== undefined && <span style={{width: 40, height: 40, borderRadius: 12, background: C.blue, color: C.white, display: 'grid', placeItems: 'center', fontSize: 24}}>{n}</span>}{text}
  </div>;
};

/** One beat's card. `points` are [text, frame it appears, tone]. */
export const Card: React.FC<{from: number; to: number; kicker?: string; title?: React.ReactNode; big?: React.ReactNode; points?: [string, number, Tone?][]; numbered?: boolean}> =
  ({from, to, kicker, title, big, points, numbered}) =>
  <In at={from} out={to} style={{position: 'absolute', left: 44, right: 44, top: 236, zIndex: 4, fontFamily: FONT, color: C.white}}>
    <Glass style={{padding: '30px 38px 34px'}}>
      {kicker && <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
        <div style={{width: 44, height: 6, borderRadius: 3, background: C.accent}} />
        <div style={{fontSize: 30, fontWeight: 800, letterSpacing: 4, color: C.pill}}>{kicker}</div>
      </div>}
      {title && <div style={{fontSize: 80, fontWeight: 900, marginTop: 12, lineHeight: 1.1, textWrap: 'balance'} as React.CSSProperties}>{title}</div>}
      {big}
      {points && <div style={{display: 'flex', flexWrap: 'wrap', gap: 14, marginTop: 24}}>
        {points.map(([t, at, tone], j) => <In key={j} at={at} out={to} y={18}><Chip text={t} tone={tone} n={numbered ? j + 1 : undefined} /></In>)}
      </div>}
    </Glass>
  </In>;

export const Label: React.FC<{text: string}> = ({text}) => <Glass style={{display: 'inline-flex', alignItems: 'center', gap: 14, padding: '14px 26px', borderRadius: 18, fontSize: 32, fontWeight: 800, fontFamily: FONT, color: C.white}}>
  <span style={{width: 12, height: 12, borderRadius: 6, background: C.accent}} />{text}
</Glass>;

/** A picture over the speaker between frames a and b. kind photo = a framed print over its own blur (wide group shots). */
export type Roll = {a: number; b: number; src: string; kind: 'video' | 'still' | 'photo'; pos?: string; label: string; start?: number};
export const RollView: React.FC<{r: Roll}> = ({r}) => {
  const {a, b} = r; const f = useCurrentFrame(); if (f < a - 1 || f > b + 8) return null;
  const k = ramp(f, a, a + 8, 0, 1, inOut), o = ramp(f, b, b + 7, 0, 1, inOut), t = f - a;
  const drift = 1.04 + t * .0009;
  const fill: React.CSSProperties = {width: '100%', height: '100%', objectFit: 'cover', objectPosition: r.pos || '50% 50%', transform: `scale(${drift})`};
  return <AbsoluteFill style={{zIndex: 8, background: C.deep, opacity: k * (1 - o), transform: `scale(${1.06 - .06 * k})`, filter: k < .9 ? `blur(${(1 - k) * 10}px)` : undefined}}>
    {r.kind === 'photo' ? <>
      <Img src={staticFile(r.src)} style={{position: 'absolute', inset: -80, width: 1240, height: 2080, objectFit: 'cover', filter: 'blur(44px) saturate(1.2)', opacity: .7}} />
      <AbsoluteFill style={{background: 'rgba(7,30,55,.45)'}} />
      <div style={{position: 'absolute', left: 30, top: 560, width: 1020, height: 765, perspective: 1600}}>
        <div style={{width: '100%', height: '100%', borderRadius: 26, overflow: 'hidden', transform: `rotateY(${-4 + 5 * Math.sin(t / 70)}deg) scale(${.92 + .08 * k})`,
          boxShadow: '0 50px 110px rgba(1,10,22,.75), 0 0 0 10px rgba(255,255,255,.94)'}}>
          <Img src={staticFile(r.src)} style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${1.02 + t * .0006})`}} />
        </div>
      </div>
    </> : <div style={{position: 'absolute', inset: 0, overflow: 'hidden'}}>
      {r.kind === 'video'
        ? <Sequence from={a} layout="none"><Loop durationInFrames={150} layout="none"><OffthreadVideo muted src={staticFile(r.src)} startFrom={r.start || 0} style={fill} /></Loop></Sequence>
        : <Img src={staticFile(r.src)} style={fill} />}
    </div>}
    <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(7,30,55,.55) 0%, rgba(7,30,55,0) 22%, rgba(7,30,55,0) 62%, rgba(7,30,55,.6) 100%)'}} />
    <div style={{position: 'absolute', left: 50, top: 236, opacity: ramp(f, a + 6, a + 14)}}><Label text={r.label} /></div>
  </AbsoluteFill>;
};

/** Full-frame chapter card over a join. Wipes in from the right, holds, wipes out to the left. */
export const JoinCard: React.FC<{a: number; b: number; n: string; name: string}> = ({a, b, n, name}) => {
  const f = useCurrentFrame(); if (f < a - 1 || f > b + 1) return null;
  const i = ramp(f, a, a + 7, 0, 1, inOut), o = ramp(f, b - 7, b, 0, 1, inOut), t = ramp(f, a + 3, a + 12, 0, 1, inOut);
  return <AbsoluteFill style={{zIndex: 9, fontFamily: FONT, color: C.white, clipPath: `inset(0 ${o * 100}% 0 ${(1 - i) * 100}%)`, background: `radial-gradient(70% 40% at 50% 45%, ${C.surface} 0%, ${C.night} 55%, ${C.deep} 100%)`}}>
    <div style={{position: 'absolute', left: 0, right: 0, top: 760, textAlign: 'center', opacity: t, transform: `translateX(${(1 - t) * 60}px)`}}>
      <div style={{display: 'inline-flex', alignItems: 'center', gap: 16, fontSize: 34, fontWeight: 800, letterSpacing: 6, color: C.sky}}><div style={{width: 44, height: 6, borderRadius: 3, background: C.accent}} />{n}</div>
      <div style={{fontSize: 120, fontWeight: 900, marginTop: 14, letterSpacing: 2}}>{name}</div>
    </div>
  </AbsoluteFill>;
};

/** Framings, one per beat in turn: wide, close, mid, closer. Larger values crowd the card above the head. */
export const ZOOMS = [1, 1.1, 1.04, 1.13];
/** The camera's zoom at frame f, given the frames where each beat starts. */
export const cameraZoom = (f: number, beatStarts: number[], zooms = ZOOMS) => {
  let zPrev = 1, zCam = 1, since = 0;
  beatStarts.forEach((at, i) => { if (f >= at - 6) { zPrev = zCam; zCam = zooms[i % zooms.length]; since = at - 6; } });
  return zPrev + (zCam - zPrev) * ramp(f, since, since + 9, 0, 1, inOut) + .02 * Math.min(1, (f - since) / 150);
};

/**
 * The speaker: a 16:9 take scaled to fill the width of the 9:16 frame, lifted so the mouth sits well above the subtitles.
 * `matte` (optional) is the same take as a VP9 video with the person as alpha; it is laid exactly over `src`.
 * `mouth` is where the mouth sits in the take, as a fraction of its height (measure it; 0.6 is a seated half-shot).
 */
export const Speaker: React.FC<{src: string; matte?: string; zoom: number; startFrom?: number; mouth?: number; lift?: number}> = ({src, matte, zoom, startFrom = 0, mouth = .6, lift = 200}) => {
  const VW = 2500, VH = VW * 9 / 16, VX = 540 - .45 * VW, VY = 1920 - VH - lift;
  const box: React.CSSProperties = {position: 'absolute', left: VX, top: VY, width: VW, height: VH, transform: `scale(${zoom})`, transformOrigin: `50% ${mouth * 100}%`};
  return <>
    <div style={{...box, zIndex: 0}}><OffthreadVideo muted src={staticFile(src)} startFrom={startFrom} style={{width: '100%', height: '100%', filter: 'brightness(.92)'}} /></div>
    {matte && <div style={{...box, zIndex: 3}}><OffthreadVideo muted transparent src={staticFile(matte)} startFrom={startFrom} style={{width: '100%', height: '100%'}} /></div>}
    {/* the room's top edge melts into night; the lifted picture fades into night under the subtitles */}
    <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: VY + 300, zIndex: 1, background: `linear-gradient(180deg, ${C.deep} 0%, ${C.deep} ${Math.round(VY / (VY + 300) * 100) - 6}%, rgba(7,30,55,0) 100%)`}} />
    <div style={{position: 'absolute', left: 0, right: 0, top: VY + VH - 260, height: 260 + lift, zIndex: 4, background: `linear-gradient(180deg, rgba(7,30,55,0) 0%, ${C.deep} 62%, ${C.deep} 100%)`}} />
  </>;
};
