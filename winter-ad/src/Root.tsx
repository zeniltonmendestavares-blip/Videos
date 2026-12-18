import React from "react";
import { Composition } from "remotion";
import { PratikoWinterAd } from "./WinterAd";

export const Root: React.FC = () => (
  <Composition
    id="PratikoWinterAd"
    component={PratikoWinterAd}
    durationInFrames={660}
    fps={30}
    width={1080}
    height={1920}
  />
);
