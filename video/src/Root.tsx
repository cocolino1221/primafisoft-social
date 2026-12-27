import React from 'react';
import {Composition} from 'remotion';
import {Episode, Wd} from './lib';
import {EPISODES} from './episodes';

// Components can't go through (JSON) props, so each episode gets its own wrapper.
export const Root: React.FC = () => (
  <>
    {EPISODES.map(({META, SCENES}) => {
      const W = META.W as Wd[];
      const end = W[W.length - 1].e + 0.9;
      const Comp: React.FC = () => <Episode SCENES={SCENES} W={W} KEY={META.KEY} audio={META.audio} ep={META.ep} end={end} next={(META as {next?: string}).next} hook={(META as {hook?: string}).hook} />;
      return <Composition key={META.id} id={META.id} component={Comp} fps={30} width={1080} height={1920} durationInFrames={Math.ceil((end + 2.2) * 30)} />;
    })}
  </>
);
