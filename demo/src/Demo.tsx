import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {C, FONT} from '../../theme/tokens';
import {SubBand, ChapterBar} from '../../theme/chrome';
import {Card, RollView, JoinCard, Speaker, cameraZoom, Roll} from '../../theme/stage';

/**
 * Twelve seconds that show every piece: subtitle band, chapter strip, beat cards with points, a punch-in per beat,
 * an event photo over the speaker, and a chapter card over a join. Media: demo/public (scripts/make-sample.sh makes
 * stand-ins; drop in your own take.mp4, take_alpha.webm and photo.jpg).
 */
export const DEMO_TOTAL = 360;
const subs = [
  {start: 10, end: 70, sub: 'Welcome back! 欢迎回来'},
  {start: 72, end: 140, sub: 'Three things this year'},
  {start: 142, end: 200, sub: 'First, the people who came'},
  {start: 236, end: 300, sub: 'Then, what comes next'},
  {start: 302, end: 350, sub: "Let's go!"},
];
const chapters = [{name: 'Hello', from: 0, to: 72}, {name: 'This year', from: 72, to: 218}, {name: 'Next year', from: 218, to: 360}];
const beats = [10, 72, 236];
const roll: Roll = {a: 142, b: 200, src: 'photo.jpg', kind: 'photo', label: 'Year-end coffee chat'};

export const Demo: React.FC = () => {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{background: C.deep, fontFamily: FONT, color: C.white}}>
    <Speaker src="take.mp4" zoom={cameraZoom(f, beats)} />
    <Card from={72} to={200} kicker="This video" title="Three things" numbered points={[['The year', 90], ['The people', 115, 'blue'], ['What is next', 135, 'accent']]} />
    <Card from={236} to={350} kicker="Next year" big={<div style={{fontSize: 170, fontWeight: 900, letterSpacing: -6, lineHeight: 1}}>2027</div>} />
    <RollView r={roll} />
    <JoinCard a={206} b={232} n="02" name="Next year" />
    <SubBand subs={subs} />
    <ChapterBar chapters={chapters} />
  </AbsoluteFill>;
};
