import React from 'react';
import {Composition, Still} from 'remotion';
import {Demo, DEMO_TOTAL} from './Demo';
import {Cover, CoverProps} from '../../theme/cover';

// Covers: edit the words here. Add `person: 'person.png'` (a transparent cut-out of you smiling) for the real thing.
const cover: CoverProps = {bg: 'photo.jpg', line1: 'A whole year', line2: 'in ', hot: 'ten minutes', banner: 'Our community · year in review'};

export const Root: React.FC = () => <>
  <Composition id="Demo" component={Demo} durationInFrames={DEMO_TOTAL} fps={30} width={1080} height={1920} />
  <Still id="Cover-3x4" component={Cover as any} defaultProps={{...cover, layout: 'tall'}} width={1080} height={1440} />
  <Still id="Cover-9x16" component={Cover as any} defaultProps={{...cover, layout: 'vert'}} width={1080} height={1920} />
  <Still id="Cover-16x9" component={Cover as any} defaultProps={{...cover, layout: 'wide'}} width={1920} height={1080} />
</>;
