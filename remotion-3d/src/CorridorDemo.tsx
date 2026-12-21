import React from "react";
import {ThreeCanvas} from "@remotion/three";
import {interpolate, useCurrentFrame, useVideoConfig, Easing} from "remotion";

const GREEN = "#58ff9a";
const DARK = "#020806";

const Arch: React.FC<{z: number; index: number}> = ({z, index}) => {
  const glow = index % 2 === 0 ? "#25d978" : "#0d8f56";
  return (
    <group position={[0, 0, z]}>
      <mesh position={[-4.15, 2.75, 0]}>
        <boxGeometry args={[0.18, 5.5, 0.22]} />
        <meshStandardMaterial color="#10251d" metalness={0.8} roughness={0.28} />
      </mesh>
      <mesh position={[4.15, 2.75, 0]}>
        <boxGeometry args={[0.18, 5.5, 0.22]} />
        <meshStandardMaterial color="#10251d" metalness={0.8} roughness={0.28} />
      </mesh>
      <mesh position={[0, 5.5, 0]}>
        <boxGeometry args={[8.4, 0.18, 0.22]} />
        <meshStandardMaterial color="#10251d" metalness={0.8} roughness={0.28} />
      </mesh>
      <mesh position={[-4.04, 2.75, 0.13]}>
        <boxGeometry args={[0.035, 5.25, 0.035]} />
        <meshStandardMaterial color={glow} emissive={glow} emissiveIntensity={2.8} />
      </mesh>
      <mesh position={[4.04, 2.75, 0.13]}>
        <boxGeometry args={[0.035, 5.25, 0.035]} />
        <meshStandardMaterial color={glow} emissive={glow} emissiveIntensity={2.8} />
      </mesh>
      <mesh position={[0, 5.38, 0.13]}>
        <boxGeometry args={[8.05, 0.035, 0.035]} />
        <meshStandardMaterial color={glow} emissive={glow} emissiveIntensity={2.8} />
      </mesh>
    </group>
  );
};

const Tunnel: React.FC<{travel: number}> = ({travel}) => (
  <group position={[0, 0, travel]}>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.08, -22]}>
      <planeGeometry args={[9, 58]} />
      <meshStandardMaterial color="#07130f" metalness={0.92} roughness={0.24} />
    </mesh>
    <mesh position={[-4.45, 2.8, -22]}>
      <boxGeometry args={[0.16, 5.8, 58]} />
      <meshStandardMaterial color="#07110d" metalness={0.72} roughness={0.34} />
    </mesh>
    <mesh position={[4.45, 2.8, -22]}>
      <boxGeometry args={[0.16, 5.8, 58]} />
      <meshStandardMaterial color="#07110d" metalness={0.72} roughness={0.34} />
    </mesh>
    <mesh position={[0, 5.72, -22]}>
      <boxGeometry args={[9, 0.16, 58]} />
      <meshStandardMaterial color="#050d09" metalness={0.6} roughness={0.42} />
    </mesh>
    {Array.from({length: 10}, (_, i) => <Arch key={i} z={-2 - i * 5.5} index={i} />)}
    {Array.from({length: 13}, (_, i) => (
      <mesh key={i} position={[0, 0.015, -i * 4.2 - 1]}>
        <boxGeometry args={[8.1, 0.018, 0.025]} />
        <meshStandardMaterial color="#0d4c32" emissive="#0b9e57" emissiveIntensity={0.75} />
      </mesh>
    ))}
    {[-3.2, -2.4, -1.6, -0.8, 0, 0.8, 1.6, 2.4, 3.2].map((x) => (
      <mesh key={x} position={[x, 0.012, -22]} rotation={[0, 0, 0]}>
        <boxGeometry args={[0.018, 0.012, 56]} />
        <meshStandardMaterial color="#0b5738" emissive="#087c47" emissiveIntensity={0.45} />
      </mesh>
    ))}
    <mesh position={[-4.32, 2.8, -22]}>
      <boxGeometry args={[0.025, 5.2, 56]} />
      <meshStandardMaterial color="#0b6d43" emissive="#0b9b5b" emissiveIntensity={1.2} />
    </mesh>
    <mesh position={[4.32, 2.8, -22]}>
      <boxGeometry args={[0.025, 5.2, 56]} />
      <meshStandardMaterial color="#0b6d43" emissive="#0b9b5b" emissiveIntensity={1.2} />
    </mesh>
  </group>
);

const Core: React.FC<{frame: number}> = ({frame}) => {
  const rotation = frame * 0.012;
  const pulse = 1 + Math.sin(frame * 0.075) * 0.035;
  return (
    <group position={[0, 2.65, -12]} rotation={[0.12, rotation, 0]} scale={pulse}>
      <mesh>
        <icosahedronGeometry args={[1.05, 2]} />
        <meshPhysicalMaterial color="#073b27" metalness={0.82} roughness={0.16} clearcoat={1} emissive="#087a45" emissiveIntensity={0.8} />
      </mesh>
      <mesh rotation={[0.7, 0.3, 0]}>
        <torusGeometry args={[1.48, 0.025, 16, 128]} />
        <meshStandardMaterial color={GREEN} emissive={GREEN} emissiveIntensity={3.5} metalness={0.5} roughness={0.2} />
      </mesh>
      <mesh rotation={[1.2, -0.45, 0.8]}>
        <torusGeometry args={[1.72, 0.012, 12, 128]} />
        <meshStandardMaterial color="#20b9ff" emissive="#20b9ff" emissiveIntensity={2.2} />
      </mesh>
      <mesh>
        <sphereGeometry args={[0.42, 48, 48]} />
        <meshBasicMaterial color="#c6ffe0" />
      </mesh>
      <pointLight color="#38ff9b" intensity={26} distance={9} />
    </group>
  );
};

const ParticleField: React.FC<{frame: number}> = ({frame}) => {
  const particles = Array.from({length: 85}, (_, i) => {
    const x = Math.sin(i * 127.1) * 3.75;
    const y = 0.25 + (Math.sin(i * 41.7) * 0.5 + 0.5) * 5.0;
    const z = -((i * 7.13) % 46) - 1;
    const drift = Math.sin(frame * 0.035 + i * 2.1) * 0.12;
    const size = 0.018 + (i % 5) * 0.006;
    return {x: x + drift, y, z, size, key: i};
  });
  return (
    <group>
      {particles.map((p) => (
        <mesh key={p.key} position={[p.x, p.y, p.z]}>
          <sphereGeometry args={[p.size, 8, 8]} />
          <meshBasicMaterial color={p.key % 4 === 0 ? "#b8ffdc" : GREEN} transparent opacity={0.72} />
        </mesh>
      ))}
    </group>
  );
};

const ThreeScene: React.FC<{frame: number}> = ({frame}) => {
  const {width, height} = useVideoConfig();
  const progress = interpolate(frame, [0, 299], [0, 1], {easing: Easing.inOut(Easing.cubic), extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  const travel = progress * 8.5;
  return (
    <ThreeCanvas
      width={width}
      height={height}
      camera={{position: [0, 2.55, 9], fov: 43, near: 0.1, far: 100}}
      style={{width: "100%", height: "100%", background: DARK}}
    >
      <color attach="background" args={[DARK]} />
      <fog attach="fog" args={["#020806", 12, 43]} />
      <ambientLight intensity={0.28} />
      <pointLight position={[0, 4.5, 1]} color="#35ff9b" intensity={18} distance={22} />
      <pointLight position={[-3, 2.5, -14]} color="#087dff" intensity={8} distance={18} />
      <directionalLight position={[3, 7, 5]} intensity={1.15} color="#c9ffe1" />
      <Tunnel travel={travel} />
      <Core frame={frame} />
      <ParticleField frame={frame} />
    </ThreeCanvas>
  );
};

export const CorridorDemo: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const titleIn = interpolate(frame, [24, 48], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  const titleOut = interpolate(frame, [238, 275], [1, 0], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  const titleY = interpolate(frame, [24, 58], [36, 0], {easing: Easing.out(Easing.cubic), extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  const endIn = interpolate(frame, [248, 280], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  const seconds = (frame / fps).toFixed(1);

  return (
    <div style={{flex: 1, background: DARK, position: "relative", overflow: "hidden", fontFamily: "Arial, Helvetica, sans-serif"}}>
      <ThreeScene frame={frame} />
      <div style={{position: "absolute", inset: 0, pointerEvents: "none", background: "linear-gradient(180deg, rgba(1,8,5,.18) 0%, transparent 28%, transparent 65%, rgba(1,7,5,.72) 100%)"}} />
      <div style={{position: "absolute", top: 105, left: 76, right: 76, display: "flex", justifyContent: "space-between", alignItems: "center", color: "rgba(204,255,225,.72)", letterSpacing: 5, fontSize: 17, fontWeight: 700}}>
        <span>FIELD / 001</span>
        <span>3D SYSTEMS</span>
      </div>
      <div style={{position: "absolute", left: 72, right: 72, top: "38%", transform: `translateY(${titleY}px)`, opacity: titleIn * titleOut, textAlign: "center", color: "white"}}>
        <div style={{fontSize: 20, fontWeight: 700, letterSpacing: 9, color: "#8effbc", marginBottom: 25}}>A NEW DIMENSION</div>
        <div style={{fontSize: 78, lineHeight: 0.98, fontWeight: 900, letterSpacing: -3, textShadow: "0 0 34px rgba(47,255,148,.32)"}}>STEP INTO<br/>THE FUTURE</div>
        <div style={{fontSize: 22, letterSpacing: 3, color: "rgba(220,255,236,.72)", marginTop: 28}}>BUILT FRAME BY FRAME</div>
      </div>
      <div style={{position: "absolute", left: 76, right: 76, bottom: 112, display: "flex", justifyContent: "space-between", alignItems: "end", color: "rgba(192,255,218,.7)", fontSize: 15, letterSpacing: 3}}>
        <span>REMOTION × THREE.JS</span>
        <span>{seconds} / 10.0 SEC</span>
      </div>
      <div style={{position: "absolute", left: 76, right: 76, bottom: 82, height: 2, background: "rgba(99,255,171,.18)"}}>
        <div style={{height: "100%", width: `${(frame / 299) * 100}%`, background: "#58ff9a", boxShadow: "0 0 14px #58ff9a"}} />
      </div>
      <div style={{position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", opacity: endIn, pointerEvents: "none"}}>
        <div style={{padding: "22px 34px", border: "1px solid rgba(115,255,179,.65)", background: "rgba(1,15,9,.72)", color: "#caffdf", letterSpacing: 8, fontSize: 20, fontWeight: 800, boxShadow: "0 0 45px rgba(36,255,139,.18)"}}>ENGINE ONLINE</div>
      </div>
    </div>
  );
};
