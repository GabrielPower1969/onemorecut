import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {C, FONT} from './tokens';

/**
 * Thumbnail for every platform from one component: a real scene behind (dimmed, slightly blurred), the speaker cut
 * out big in front with a thin white outline, two lines of huge slanted heavy words (dark outline + hard shadow),
 * one phrase in the accent colour, and a solid accent banner underneath.
 *
 * Sizes: `tall` 1080x1440 (3:4, 小红书 / 视频号 / 抖音竖封面), `vert` 1080x1920 (9:16), `wide` 1920x1080 (16:9,
 * YouTube / B站; 抖音 crops its 4:3 横封面 from it, keep the words in the left 60 %).
 * The person PNG needs a transparent background (cut it from a smiling frame of the take).
 */
export type CoverProps = {
  bg: string;            // scene photo in public/
  person?: string;       // transparent PNG in public/ (optional)
  line1: string;         // first big line
  line2: string;         // second big line, plain part
  hot?: string;          // second big line, accent part (the question, the number)
  banner: string;        // who / what, on the accent banner
  bgPos?: string;
  layout?: 'tall' | 'vert' | 'wide';
};

const big = (size: number): React.CSSProperties => ({fontSize: size, fontWeight: 900, lineHeight: 1.02, fontStyle: 'italic', transform: 'skewX(-8deg)',
  WebkitTextStroke: `${size / 22}px #06121f`, paintOrder: 'stroke fill', textShadow: `${size / 22}px ${size / 18}px 0 rgba(0,0,0,.85), 0 0 40px rgba(0,0,0,.5)`, whiteSpace: 'nowrap'} as any);

// rough width in em: CJK ≈ 1, Latin ≈ 0.62 (heavy italic), plus the skew and stroke
const ems = (t: string) => [...t].reduce((a, ch) => a + (/[\u2E80-\uFFFF]/.test(ch) ? 1 : ch === ' ' ? .3 : .62), 0) + .3;
const fit = (base: number, t: string, room: number) => Math.min(base, room / ems(t));

export const Cover: React.FC<CoverProps> = ({bg, person, line1, line2, hot = '', banner, bgPos = '50% 50%', layout = 'tall'}) => {
  const wide = layout === 'wide', s = wide ? 1.05 : 1, textTop = wide ? 120 : layout === 'tall' ? 70 : 220, room = wide ? 1100 : 980;
  return <AbsoluteFill style={{background: C.deep, fontFamily: FONT, color: C.white, overflow: 'hidden'}}>
    <Img src={staticFile(bg)} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: bgPos, filter: 'brightness(.55) saturate(1.15) blur(2px)', transform: 'scale(1.04)'}} />
    <AbsoluteFill style={{background: `radial-gradient(70% 55% at 50% 75%, ${C.blue}47 0%, rgba(7,30,55,0) 70%), linear-gradient(180deg, rgba(4,14,28,.75) 0%, rgba(4,14,28,.15) 45%, rgba(4,14,28,.35) 100%)`}} />
    {person && <Img src={staticFile(person)} style={{position: 'absolute', bottom: 0, height: wide ? 1000 : layout === 'tall' ? 900 : 1150,
      ...(wide ? {right: -40} : {left: '50%', transform: 'translateX(-46%)'}), filter: 'drop-shadow(0 0 3px rgba(255,255,255,.9)) drop-shadow(0 30px 50px rgba(0,0,0,.6)) brightness(1.06) contrast(1.06)'}} />}
    <div style={{position: 'absolute', top: textTop, ...(wide ? {left: 80} : {left: 0, right: 0, textAlign: 'center'})}}>
      <div style={big(fit(150 * s, line1, room))}>{line1}</div>
      <div style={{...big(fit(170 * s, line2 + hot, room)), marginTop: 6}}>{line2}<span style={{color: C.accent}}>{hot}</span></div>
      <div style={{display: 'inline-block', marginTop: 26, padding: '12px 34px', background: C.accent, color: C.white, fontSize: 52 * s, fontWeight: 900, transform: 'skewX(-8deg)', boxShadow: '8px 8px 0 rgba(0,0,0,.6)'}}>{banner}</div>
    </div>
  </AbsoluteFill>;
};
