import React from 'react';
import {Composition} from 'remotion';
import {Demo, DEMO_TOTAL} from './Demo';
export const Root: React.FC = () => <Composition id="Demo" component={Demo} durationInFrames={DEMO_TOTAL} fps={30} width={1080} height={1920} />;
