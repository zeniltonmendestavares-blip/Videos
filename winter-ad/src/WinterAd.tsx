import React from "react";
import {
  AbsoluteFill,
  Img,
  OffthreadVideo,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";

const cream = "#F3EEE6";
const dark = "#182321";
const green = "#17483F";
const photos = [
  "1_2298f104-69bf-4642-8484-f19e803cc264.jpg",
  "2_cb86762e-a651-4c8f-ab59-d747c8044506.jpg",
  "3_6b5e46c1-d9c7-4e0e-9399-dd6b958fde90.jpg",
  "4_3a4e16f2-1087-498e-add9-f87ce63de11f.jpg",
  "5_c857ec2c-54a6-41c2-9824-2757f4e21430.jpg",
  "6_afd0a6ba-9c2b-4352-9113-f41165092953.jpg",
  "7_07c369e7-0dc2-4028-a256-fed0378e9818.jpg",
  "8_81bf9bef-9100-43e8-8984-819bb0b19958.jpg",
  "9_f538eb12-f366-4b18-a4f1-dd2616becc4c.jpg",
  "10_76f4ad99-9a31-449f-90cd-83b1f853365f.jpg",
  "11_866a9b3e-5dc3-4a2d-93f5-3e808759c1aa.jpg",
];

const Photo: React.FC<{ index: number; title: string; subtitle?: string }> = ({ index, title, subtitle }) => {
  const frame = useCurrentFrame();
  const scale = interpolate(frame, [0, 100], [1.02, 1.13], { extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ backgroundColor: dark }}>
      <Img
        src={`https://raw.githubusercontent.com/zeniltonmendestavares-blip/Videos/main/${photos[index]}`}
        style={{ width: "100%", height: "100%", objectFit: "cover", transform: `scale(${scale})` }}
      />
      <AbsoluteFill style={{ background: "linear-gradient(180deg,rgba(0,0,0,.05) 35%,rgba(0,0,0,.68) 100%)" }} />
      <div style={{ position: "absolute", left: 76, right: 76, bottom: 160, color: cream, fontFamily: "Arial, sans-serif" }}>
        <div style={{ fontSize: 24, letterSpacing: 7, fontWeight: 700, marginBottom: 22 }}>PRÁTIKO</div>
        <div style={{ fontSize: 76, lineHeight: 1.03, fontWeight: 800, maxWidth: 900 }}>{title}</div>
        {subtitle ? <div style={{ fontSize: 31, marginTop: 24, opacity: .94 }}>{subtitle}</div> : null}
      </div>
    </AbsoluteFill>
  );
};

const TitleCard: React.FC<{ title: string; subtitle?: string }> = ({ title, subtitle }) => (
  <AbsoluteFill style={{ background: cream, color: dark, justifyContent: "center", padding: 82, fontFamily: "Arial, sans-serif" }}>
    <div style={{ color: green, fontSize: 25, letterSpacing: 8, fontWeight: 800, marginBottom: 44 }}>PRÁTIKO</div>
    <div style={{ fontSize: 91, lineHeight: 1.02, fontWeight: 800 }}>{title}</div>
    {subtitle ? <div style={{ fontSize: 35, marginTop: 34, lineHeight: 1.25 }}>{subtitle}</div> : null}
    <div style={{ position: "absolute", bottom: 100, left: 82, right: 82, height: 5, background: green }} />
  </AbsoluteFill>
);

export const PratikoWinterAd: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: dark }}>
    <Sequence from={0} durationInFrames={75}>
      <TitleCard title="December plans?" subtitle="Make an entrance." />
    </Sequence>
    <Sequence from={75} durationInFrames={150}>
      <OffthreadVideo src={staticFile("scenes/christmas-market.mp4")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      <AbsoluteFill style={{ justifyContent: "flex-end", padding: 78, background: "linear-gradient(transparent 55%,rgba(0,0,0,.55))" }}>
        <div style={{ color: "white", fontSize: 70, fontWeight: 800, fontFamily: "Arial" }}>Christmas markets?</div>
      </AbsoluteFill>
    </Sequence>
    <Sequence from={225} durationInFrames={90}>
      <Photo index={2} title="Dinner dates?" subtitle="A look that does the talking." />
    </Sequence>
    <Sequence from={315} durationInFrames={150}>
      <OffthreadVideo src={staticFile("scenes/dinner-date.mp4")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      <AbsoluteFill style={{ justifyContent: "flex-end", padding: 78, background: "linear-gradient(transparent 55%,rgba(0,0,0,.55))" }}>
        <div style={{ color: "white", fontSize: 70, fontWeight: 800, fontFamily: "Arial" }}>New Year's Eve?</div>
      </AbsoluteFill>
    </Sequence>
    <Sequence from={465} durationInFrames={105}>
      <Photo index={5} title="One coat." subtitle="So many occasions." />
    </Sequence>
    <Sequence from={570} durationInFrames={90}>
      <TitleCard title="Make every winter outfit count." subtitle="Discover your look at PRÁTIKO." />
    </Sequence>
  </AbsoluteFill>
);
