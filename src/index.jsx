import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {LongLinkReplica} from './LongLinkReplica.jsx';

export const RemotionRoot = () => (
  <Composition
    id="LongLinkReplica"
    component={LongLinkReplica}
    durationInFrames={240}
    fps={30}
    width={1920}
    height={1080}
    defaultProps={{}}
  />
);

registerRoot(RemotionRoot);

