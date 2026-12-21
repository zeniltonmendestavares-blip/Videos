import React from "react";
import {ThreeCanvas} from "@remotion/three";
import {interpolate, useCurrentFrame, useVideoConfig, Easing} from "remotion";

const clamp = {extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const};
const green = "#83ff35";
const lime = "#b5ff3b";
const dark = "#05080b";

const Metal = ({color = "#26313a", emissive = "#000000", intensity = 0}: {color?: string; emissive?: string; intensity?: number}) => (
  <meshStandardMaterial color={color} metalness={0.82} roughness={0.24} emissive={emissive} emissiveIntensity={intensity}/>
);

const Ring = ({radius, tube = 0.06, color = green, rotation = [0, 0, 0] as [number, number, number]}: {radius: number; tube?: number; color?: string; rotation?: [number, number, number]}) => (
  <mesh rotation={rotation}><torusGeometry args={[radius, tube, 16, 96]}/><meshStandardMaterial color={color} emissive={color} emissiveIntensity={2.2} metalness={0.55} roughness={0.2}/></mesh>
);

const Presenter = ({frame}: {frame: number}) => {
  const bob = Math.sin(frame * 0.075) * 0.045;
  return <group position={[0, -2.05 + bob, 2.2]} scale={0.9}>
    <mesh position={[0, -0.5, 0]}><capsuleGeometry args={[0.48, 1.05, 5, 12]}/><meshStandardMaterial color="#f0f0eb" roughness={0.85}/></mesh>
    <mesh position={[0, 0.72, 0]}><sphereGeometry args={[0.47, 24, 24]}/><meshStandardMaterial color="#d99570" roughness={0.8}/></mesh>
    <mesh position={[0, 1.03, -0.04]} scale={[1.02, 0.55, 1]}><sphereGeometry args={[0.47, 20, 16]}/><meshStandardMaterial color="#6d3d28" roughness={0.95}/></mesh>
    <mesh position={[-0.17, 0.77, 0.405]}><sphereGeometry args={[0.035, 10, 10]}/><meshBasicMaterial color="#171717"/></mesh>
    <mesh position={[0.17, 0.77, 0.405]}><sphereGeometry args={[0.035, 10, 10]}/><meshBasicMaterial color="#171717"/></mesh>
    <mesh position={[0, 0.57, 0.43]} rotation={[0, 0, Math.PI]}><torusGeometry args={[0.1, 0.018, 8, 24, Math.PI]}/><meshBasicMaterial color="#713e32"/></mesh>
    <mesh position={[-0.62, -0.15, 0]} rotation={[0, 0, -0.28 + Math.sin(frame * .08) * .18]}><capsuleGeometry args={[0.12, 0.68, 4, 8]}/><meshStandardMaterial color="#d99570"/></mesh>
    <mesh position={[0.62, -0.15, 0]} rotation={[0, 0, 0.28 - Math.sin(frame * .08) * .18]}><capsuleGeometry args={[0.12, 0.68, 4, 8]}/><meshStandardMaterial color="#d99570"/></mesh>
  </group>;
};

const InstallWheel = ({frame}: {frame: number}) => <group position={[0, 0.15, -1.6]} rotation={[0, 0, Math.sin(frame * .012) * .035]}>
  <mesh rotation={[0, 0, Math.PI / 6]}><cylinderGeometry args={[2.05, 2.05, .42, 6, 1]}/><Metal color="#303b43"/></mesh>
  <mesh rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[1.86, .12, 18, 96]}/><Metal color="#9aa5a9"/></mesh>
  {[0, 1, 2].map((n) => {const a = -Math.PI / 2 + n * Math.PI * 2 / 3; return <group key={n} position={[Math.cos(a) * 1.08, Math.sin(a) * 1.08, .28]}>
    <mesh><cylinderGeometry args={[.43, .48, .16, 48]}/><Metal color="#a6b0a7"/></mesh>
    <mesh position={[0, 0, .1]}><cylinderGeometry args={[.34, .34, .12, 48]}/><meshStandardMaterial color={lime} emissive={green} emissiveIntensity={1.7}/></mesh>
    <mesh position={[0, 0, .18]}><sphereGeometry args={[.2, 24, 16]}/><meshBasicMaterial color="#e5ffc1"/></mesh>
  </group>;})}
  {[0, 1, 2].map((n) => {const a = -Math.PI / 2 + n * Math.PI * 2 / 3 + Math.PI / 3; return <mesh key={n} position={[Math.cos(a) * 1.08, Math.sin(a) * 1.08, .24]}><cylinderGeometry args={[.34, .38, .18, 48]}/><meshStandardMaterial color="#05090b" metalness={.6} roughness={.28}/></mesh>;})}
  <mesh position={[0, 0, .32]}><cylinderGeometry args={[.18, .2, .15, 32]}/><Metal color="#89948d"/></mesh>
</group>;

const WebsitePanel = ({frame}: {frame: number}) => <group position={[0, .25, -2.4]} rotation={[0, Math.sin(frame * .01) * .1, 0]}>
  <mesh><boxGeometry args={[5.5, 3.5, .16]}/><meshStandardMaterial color="#e7e8e8" roughness={.6}/></mesh>
  <mesh position={[0, 1.68, .095]}><boxGeometry args={[5.5, .22, .025]}/><meshStandardMaterial color="#151b21"/></mesh>
  <mesh position={[-2.25, 1.68, .12]}><sphereGeometry args={[.045, 12, 12]}/><meshBasicMaterial color="#ff5959"/></mesh>
  <mesh position={[-2.08, 1.68, .12]}><sphereGeometry args={[.045, 12, 12]}/><meshBasicMaterial color="#ffd45c"/></mesh>
  <mesh position={[-1.91, 1.68, .12]}><sphereGeometry args={[.045, 12, 12]}/><meshBasicMaterial color="#74e88b"/></mesh>
  <mesh position={[0, -.05, .11]}><circleGeometry args={[.42, 48]}/><meshBasicMaterial color="#10151b"/></mesh>
  {Array.from({length: 12}, (_, i) => <mesh key={i} position={[0, -.05, .12]} rotation={[0, 0, i * Math.PI / 6]}><boxGeometry args={[.035, 1.55, .02]}/><meshBasicMaterial color="#1b222a"/></mesh>)}
  <mesh position={[0, -1.22, .12]}><boxGeometry args={[3.9, .06, .02]}/><meshBasicMaterial color="#b4b8ba"/></mesh>
</group>;

const CupMachine = ({frame}: {frame: number}) => <group position={[0, .1, -2.2]} rotation={[0, frame * .002, 0]}>
  <mesh rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[1.82, .13, 20, 100]}/><Metal color="#8c9a8b"/></mesh>
  <mesh position={[0, -.1, .05]}><cylinderGeometry args={[1.35, 1.35, .2, 64]}/><meshStandardMaterial color="#111a16" metalness={.65} roughness={.25}/></mesh>
  {Array.from({length: 72}, (_, i) => {const a = i * Math.PI * 2 / 72; const r = .55 + (i % 6) * .115; const h = .2 + (i % 5) * .045; const c = i % 13 === 0 ? "#ff4b3e" : lime; return <mesh key={i} position={[Math.cos(a) * r, .18 + h / 2, Math.sin(a) * r]}><cylinderGeometry args={[.025, .04, h, 8]}/><meshStandardMaterial color={c} emissive={c} emissiveIntensity={1.4}/></mesh>;})}
  <mesh position={[0, -.35, .1]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[.34, .34, 2.4, 48]}/><meshStandardMaterial color="#f2f1e8" metalness={.15} roughness={.32}/></mesh>
</group>;

const DataTunnel = ({frame}: {frame: number}) => <group position={[0, 0, -3]}>
  {Array.from({length: 17}, (_, i) => <group key={i} position={[0, 0, -i * 1.5]}>
    <mesh position={[0, 0, 0]}><boxGeometry args={[7.5, .035, .035]}/><meshBasicMaterial color="#74ff38"/></mesh>
    {Array.from({length: 12}, (_, j) => <mesh key={j} position={[-3.4 + j * .62, Math.sin(frame * .04 + i + j) * .35, 0]}><boxGeometry args={[.035, .6 + ((i + j) % 4) * .2, .035]}/><meshBasicMaterial color={j % 3 === 0 ? "#d9ffad" : "#51d92a"}/></mesh>)}
  </group>)}
</group>;

const ServerAisle = ({frame}: {frame: number}) => <group position={[0, 0, -1]}>
  {[-1, 1].map((side) => <group key={side} position={[side * 2.2, 0, 0]}>
    {Array.from({length: 6}, (_, i) => <group key={i} position={[0, 0, -i * 1.45]}>
      <mesh position={[0, 1.1, 0]}><boxGeometry args={[1.15, 2.25, .75]}/><Metal color="#18232a"/></mesh>
      {Array.from({length: 7}, (_, j) => <mesh key={j} position={[0, .25 + j * .25, .39]}><boxGeometry args={[.92, .035, .035]}/><meshBasicMaterial color={j % 3 === 0 ? "#a5ff48" : "#40515a"}/></mesh>)}
      {Array.from({length: 8}, (_, j) => <mesh key={j} position={[-.38 + (j % 4) * .25, .38 + Math.floor(j / 4) * .5, .42]}><sphereGeometry args={[.035, 8, 8]}/><meshBasicMaterial color={j % 3 === 0 ? green : "#d4e4e6"}/></mesh>)}
    </group>)}
  </group>)}
  <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.25, -4]}><planeGeometry args={[4.2, 18]}/><meshStandardMaterial color="#151b20" metalness={.7} roughness={.3}/></mesh>
</group>;

const Laptop = ({frame}: {frame: number}) => <group position={[0, -.35, -1.7]} rotation={[-.12, Math.sin(frame * .008) * .08, 0]}>
  <mesh position={[0, -.6, .25]} rotation={[-.1, 0, 0]}><boxGeometry args={[4.5, .16, 2.6]}/><Metal color="#87939a"/></mesh>
  <mesh position={[0, .55, -.95]} rotation={[.08, 0, 0]}><boxGeometry args={[4.5, 2.7, .14]}/><Metal color="#9ca7a9"/></mesh>
  <mesh position={[0, .55, -.86]}><planeGeometry args={[4.18, 2.35]}/><meshBasicMaterial color="#070d12"/></mesh>
  {Array.from({length: 8}, (_, i) => <mesh key={i} position={[-1.55 + (i % 4) * 1.03, .15 + Math.floor(i / 4) * .78, -.77]}><boxGeometry args={[.8, .52, .015]}/><meshBasicMaterial color={["#1e3c31", "#293b4b", "#38432a", "#24333c"][i % 4]}/></mesh>)}
  <mesh position={[0, .55, -.75]}><ringGeometry args={[.28, .34, 48]}/><meshBasicMaterial color={green}/></mesh>
</group>;

const SceneWorld = ({frame, second}: {frame: number; second: number}) => {
  const visible = (a: number, b: number) => second >= a && second < b;
  return <>
    <color attach="background" args={[dark]}/>
    <fog attach="fog" args={["#071016", 8, 28]}/>
    <ambientLight intensity={.45}/>
    <directionalLight position={[4, 7, 5]} intensity={1.6} color="#d7f6d2"/>
    <pointLight position={[-4, 3, 1]} intensity={30} distance={13} color="#6dff32"/>
    <pointLight position={[4, 2, -4]} intensity={22} distance={15} color="#4b8dff"/>
    {visible(0, 10) && <InstallWheel frame={frame}/>}
    {visible(10, 20) && <WebsitePanel frame={frame}/>}
    {visible(20, 30) && <DataTunnel frame={frame}/>}
    {visible(30, 40) && <CupMachine frame={frame}/>}
    {visible(40, 45) && <DataTunnel frame={frame}/>}
    {visible(45, 55) && <ServerAisle frame={frame}/>}
    {visible(55, 65) && <Laptop frame={frame}/>}
    {visible(65, 70.1) && <WebsitePanel frame={frame}/>}
    <Presenter frame={frame}/>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2.65, -4]}><planeGeometry args={[30, 40]}/><meshStandardMaterial color="#080d10" metalness={.45} roughness={.55}/></mesh>
  </>;
};

const captionFor = (s: number) => {
  if (s < 5) return {eyebrow: "A NEW WAY TO BUILD", title: "FROM IDEA TO DIGITAL WORLD", sub: "A visual journey through the system"};
  if (s < 10) return {eyebrow: "INSTALL", title: "THREE SIMPLE STEPS", sub: "A clear process. A powerful result."};
  if (s < 20) return {eyebrow: "WEBSITE BUILDER", title: "TURN IT INTO A WHOLE WEBSITE", sub: "From a simple concept to a complete experience"};
  if (s < 30) return {eyebrow: "AUTOMATION", title: "LET THE SYSTEM DO THE WORK", sub: "Code, structure and data working together"};
  if (s < 40) return {eyebrow: "CUP.JS", title: "IF IT REMEMBERS", sub: "Persistent logic. Connected components."};
  if (s < 45) return {eyebrow: "LIVE DATA", title: "934,367", sub: "Signals processed in real time"};
  if (s < 55) return {eyebrow: "INFRASTRUCTURE", title: "BUILT TO SCALE", sub: "A powerful engine behind every experience"};
  if (s < 65) return {eyebrow: "THEN", title: "DESIGN. BUILD. LAUNCH.", sub: "One workflow from start to finish"};
  return {eyebrow: "THE RESULT", title: "YOUR WEBSITE, REIMAGINED", sub: "A complete digital experience"};
};

export const OriginalRebuild: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps, width, height} = useVideoConfig();
  const second = frame / fps;
  const shot = Math.floor(second / 5);
  const local = (second % 5) / 5;
  const fade = Math.min(interpolate(local, [0, .16], [0, 1], clamp), interpolate(local, [.82, 1], [1, 0], clamp));
  const cap = captionFor(second);
  const cameraZ = interpolate(second, [0, 70], [9.5, 7.6], {easing: Easing.inOut(Easing.cubic), ...clamp});
  return <div style={{flex: 1, position: "relative", overflow: "hidden", background: dark, fontFamily: "Arial, Helvetica, sans-serif"}}>
    <ThreeCanvas width={width} height={height} camera={{position: [0, .35, cameraZ], fov: 42, near: .1, far: 100}} style={{width: "100%", height: "100%"}}>
      <SceneWorld frame={frame} second={second}/>
    </ThreeCanvas>
    <div style={{position: "absolute", inset: 0, pointerEvents: "none", background: "linear-gradient(180deg,rgba(0,0,0,.68),transparent 25%,transparent 62%,rgba(0,0,0,.8))"}}/>
    <div style={{position: "absolute", top: 94, left: 68, right: 68, display: "flex", justifyContent: "space-between", color: "rgba(224,255,215,.72)", fontSize: 17, letterSpacing: 4, fontWeight: 700}}>
      <span>BUILD / 3D SYSTEM</span><span>VOL. 001</span>
    </div>
    <div style={{position: "absolute", top: "16%", left: 56, right: 56, textAlign: "center", opacity: fade}}>
      <div style={{fontSize: 19, letterSpacing: 8, color: lime, fontWeight: 800, marginBottom: 22}}>{cap.eyebrow}</div>
      <div style={{fontSize: cap.title.length > 23 ? 48 : 68, lineHeight: 1.04, color: "#fff", fontWeight: 900, letterSpacing: -1.8, textShadow: "0 5px 35px rgba(0,0,0,.85)"}}>{cap.title}</div>
      <div style={{fontSize: 21, color: "rgba(238,247,239,.8)", letterSpacing: 1.4, marginTop: 22}}>{cap.sub}</div>
    </div>
    <div style={{position: "absolute", bottom: 112, left: 68, right: 68, display: "flex", justifyContent: "space-between", color: "rgba(226,255,218,.7)", fontSize: 15, letterSpacing: 3}}>
      <span>REMOTION × THREE.JS</span><span>{second.toFixed(1)} / 70.0 SEC</span>
    </div>
    <div style={{position: "absolute", bottom: 82, left: 68, right: 68, height: 3, background: "rgba(255,255,255,.16)"}}>
      <div style={{height: "100%", width: `${(frame / 2099) * 100}%`, background: green, boxShadow: "0 0 16px #83ff35"}}/>
    </div>
    <div style={{position: "absolute", right: 68, bottom: 140, color: "rgba(255,255,255,.36)", fontSize: 12, letterSpacing: 3}}>SHOT {String(shot + 1).padStart(2, "0")} / 14</div>
  </div>;
};
