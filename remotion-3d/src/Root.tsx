import React from "react";
import {Composition} from "remotion";
import {CorridorDemo} from "./CorridorDemo";
import {OriginalRebuild} from "./OriginalRebuild";

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="CorridorDemo" component={CorridorDemo} durationInFrames={300} fps={30} width={1080} height={1920}/>
    <Composition id="OriginalRebuild" component={OriginalRebuild} durationInFrames={2100} fps={30} width={1080} height={1920}/>
  </>
);
