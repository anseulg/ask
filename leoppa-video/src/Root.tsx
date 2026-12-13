import React from 'react';
import {Composition, Still} from 'remotion';
import data from './data/ep06.json';
import {EP06} from './episodes/EP06';
import {ThumbA, ThumbB} from './episodes/EP06Thumbs';

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="EP06" component={EP06} durationInFrames={data.durationInFrames} fps={30} width={1920} height={1080} />
    <Still id="EP06-ThumbA" component={ThumbA} width={1280} height={720} />
    <Still id="EP06-ThumbB" component={ThumbB} width={1280} height={720} />
  </>
);
