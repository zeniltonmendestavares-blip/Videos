import React from "react";
import {ThreeCanvas} from "@remotion/three";
import {interpolate,useCurrentFrame,useVideoConfig,Easing} from "remotion";

const G="#b7ff32",D="#030608",cl={extrapolateLeft:"clamp" as const,extrapolateRight:"clamp" as const};
const glow=(c=G)=><meshStandardMaterial color={c} emissive={c} emissiveIntensity={1.8} metalness={.5} roughness={.25}/>;
const metal=(c="#202b30")=><meshStandardMaterial color={c} metalness={.8} roughness={.24}/>;

const Hall=({f}:{f:number})=><>
 <color attach="background" args={[D]}/><fog attach="fog" args={["#050a0d",12,34]}/>
 <ambientLight intensity={.5}/><directionalLight position={[3,7,5]} intensity={1.7}/>
 <pointLight position={[0,3,-5]} intensity={28} distance={22} color="#9cff32"/>
 <mesh rotation={[-Math.PI/2,0,0]} position={[0,-2.45,-8]}><planeGeometry args={[15,40]}/><meshStandardMaterial color="#090f12" metalness={.5}/></mesh>
 {Array.from({length:18},(_,i)=><mesh key={"f"+i} position={[0,-2.42,3-i*1.65]}><boxGeometry args={[12,.018,.025]}/><meshBasicMaterial color="#9aff31" transparent opacity={.3}/></mesh>)}
 {[-1,1].map(side=><group key={side}>
  {Array.from({length:14},(_,i)=><mesh key={i} position={[side*3.3,0,2-i*1.85]}><boxGeometry args={[.055,5.1,.07]}/><meshBasicMaterial color="#dce8e7" transparent opacity={.68}/></mesh>)}
 </group>)}
 {Array.from({length:12},(_,i)=><mesh key={"c"+i} position={[0,2.55,2-i*1.9]}><boxGeometry args={[6.3,.055,.09]}/><meshBasicMaterial color="#dce8e7" transparent opacity={.7+Math.sin(f*.08)*.1}/></mesh>)}
</>;

const Guy=({f,g=1}:{f:number;g?:number})=><group position={[0,-2.17,2.1]} scale={.78}>
 <mesh position={[0,-.55,0]}><capsuleGeometry args={[.49,.95,6,12]}/><meshStandardMaterial color="#f1f1e9"/></mesh>
 <mesh position={[0,.58,.02]}><sphereGeometry args={[.48,32,24]}/><meshStandardMaterial color="#e2a17c"/></mesh>
 <mesh position={[0,.91,-.06]} scale={[1.02,.58,1]}><sphereGeometry args={[.47,28,20]}/><meshStandardMaterial color="#75452e"/></mesh>
 <mesh position={[0,.34,.27]} scale={[.82,.52,.45]}><sphereGeometry args={[.38,24,16]}/><meshStandardMaterial color="#98563d"/></mesh>
 {[-.16,.16].map(x=><mesh key={x} position={[x,.62,.44]}><sphereGeometry args={[.04,12,12]}/><meshBasicMaterial color="#151719"/></mesh>)}
 <mesh position={[0,.49,.455]}><sphereGeometry args={[.045,12,12]}/><meshStandardMaterial color="#bd7958"/></mesh>
 <mesh position={[0,.27,.39]} rotation={[0,0,Math.PI]}><torusGeometry args={[.12,.025,8,24,Math.PI]}/><meshBasicMaterial color="#f7d8c8"/></mesh>
 {[-1,1].map((s)=><group key={s} position={[s*.55,-.12,0]} rotation={[0,0,(g===1?s*.65:s*-.6)+Math.sin(f*.09)*.12]}>
  <mesh position={[0,-.38,0]}><capsuleGeometry args={[.115,.65,4,8]}/><meshStandardMaterial color="#e2a17c"/></mesh>
  <mesh position={[0,-.78,.02]}><sphereGeometry args={[.13,12,12]}/><meshStandardMaterial color="#e2a17c"/></mesh>
 </group>)}
</group>;

const Gpu=({f}:{f:number})=><group position={[0,.15,-1.7]} rotation={[.05,Math.sin(f*.018)*.16,-.08]}>
 <mesh><boxGeometry args={[3.7,1.35,.42]}/>{metal("#172229")}</mesh>
 {[-1.05,1.05].map((x,i)=><group key={i} position={[x,0,.28]}>
  <mesh><cylinderGeometry args={[.48,.48,.12,48]}/>{metal("#11191e")}</mesh>
  <mesh rotation={[Math.PI/2,0,f*.04+i]}><torusGeometry args={[.39,.035,8,48]}/>{glow()}</mesh>
  {Array.from({length:7},(_,n)=><mesh key={n} position={[Math.cos(n*Math.PI*2/7)*.23,Math.sin(n*Math.PI*2/7)*.23,.09]}><boxGeometry args={[.055,.34,.025]}/>{glow("#a6c58e")}</mesh>)}
 </group>)}
 <mesh position={[0,0,.36]}><boxGeometry args={[.78,.6,.08]}/>{glow("#a4ff35")}</mesh>
</group>;

const Chip=({f}:{f:number})=><group position={[0,.12,-1.6]} rotation={[.18,f*.012,0]}>
 <mesh><boxGeometry args={[2.8,2.35,.48]}/><meshStandardMaterial color="#9dff23" emissive="#4a9d0b" emissiveIntensity={.5} metalness={.62}/></mesh>
 <mesh position={[0,0,.26]}><boxGeometry args={[2.5,2.05,.08]}/>{metal("#11191b")}</mesh>
 <mesh position={[0,0,.32]}><boxGeometry args={[1.65,1.45,.06]}/>{glow("#baff32")}</mesh>
 {Array.from({length:9},(_,i)=><mesh key={i} position={[-1.28+i*.32,0,.1]}><boxGeometry args={[.055,2.55,.09]}/>{glow("#b9ff51")}</mesh>)}
 <mesh position={[0,0,.4]}><torusGeometry args={[.62,.035,8,48]}/>{glow("#d7ff86")}</mesh>
</group>;

const Cup=({f,moon=false}:{f:number;moon?:boolean})=><group position={[0,.1,-1.7]} rotation={[0,Math.sin(f*.02)*.12,0]}>
 {moon&&<mesh rotation={[-Math.PI/2,0,0]} position={[0,-1.3,0]}><sphereGeometry args={[2.6,32,16,0,Math.PI*2,0,Math.PI/2]}/><meshStandardMaterial color="#5d6268"/></mesh>}
 <mesh position={[0,-.15,0]}><cylinderGeometry args={[.58,.72,1.65,48]}/><meshStandardMaterial color="#e8e8d8"/></mesh>
 <mesh position={[0,-.15,.015]}><cylinderGeometry args={[.61,.66,.72,48]}/><meshStandardMaterial color="#b9a26e"/></mesh>
 <mesh position={[0,.72,0]}><cylinderGeometry args={[.62,.62,.18,48]}/>{glow("#8ee522")}</mesh>
 <mesh position={[.68,-.08,0]} rotation={[Math.PI/2,0,0]}><torusGeometry args={[.27,.075,12,40]}/><meshStandardMaterial color="#e8e8d8"/></mesh>
</group>;

const Files=({f,done=false}:{f:number;done?:boolean})=><group position={[0,.05,-1.7]} rotation={[0,Math.sin(f*.016)*.1,0]}>
 {["index.html","headline.js","cup.js","beans.js","menu.js"].map((n,i)=><group key={n} position={[0,1.15-i*.57,0]}>
  <mesh><boxGeometry args={[3.65,.43,.12]}/><meshStandardMaterial color={done?"#a6ef38":"#e8e6d9"}/></mesh>
  <mesh position={[-1.25,0,.08]}><boxGeometry args={[.2,.2,.04]}/><meshBasicMaterial color={done?"#1c5e1d":"#26353a"}/></mesh>
  <mesh position={[.25,0,.09]}><boxGeometry args={[1.45,.035,.025]}/><meshBasicMaterial color={done?"#285c23":"#71807e"}/></mesh>
 </group>)}
</group>;

const Lens=({f,fixed=false}:{f:number;fixed?:boolean})=><group position={[0,.1,-1.6]} rotation={[0,0,Math.sin(f*.02)*.08]}>
 <mesh><torusGeometry args={[1.22,.13,18,96]}/>{metal("#b8c2c2")}</mesh>
 <mesh position={[0,0,-.02]}><circleGeometry args={[1.1,48]}/><meshBasicMaterial color="#0b1115"/></mesh>
 {Array.from({length:8},(_,i)=><mesh key={i} position={[-.7+(i%4)*.46,-.7+Math.floor(i/4)*.75,.05]}><boxGeometry args={[.4,.65,.025]}/><meshBasicMaterial color={fixed?"#73e42c":i%2?"#a31572":"#eb3e9b"}/></mesh>)}
 <mesh position={[.85,-.95,.05]} rotation={[0,0,-.68]}><capsuleGeometry args={[.13,.95,4,8]}/>{metal("#c6d0d0")}</mesh>
</group>;

const Neural=({f}:{f:number})=><group position={[0,.15,-1.8]} rotation={[f*.004,f*.01,0]}>
 <mesh><sphereGeometry args={[1.2,32,24]}/><meshBasicMaterial color="#74e21f" wireframe transparent opacity={.18}/></mesh>
 {Array.from({length:100},(_,i)=>{const y=1-2*(i+.5)/100,r=Math.sqrt(1-y*y),a=i*2.399;return <mesh key={i} position={[Math.cos(a)*r*1.25,y*1.25,Math.sin(a)*r*1.25]}><sphereGeometry args={[.035,8,8]}/><meshBasicMaterial color={i%8===0?"#e6ffac":G}/></mesh>})}
</group>;

const Loop=({f}:{f:number})=><group position={[0,.05,-1.6]} rotation={[0,0,Math.sin(f*.025)*.04]}>
 <mesh><torusGeometry args={[1.35,.06,10,96]}/>{glow("#7de52b")}</mesh>
 {["WRITE","FIX","READ","RUN"].map((v,i)=><group key={v} position={[Math.cos(i*Math.PI/2)*1.45,Math.sin(i*Math.PI/2)*1.45,.1]}>
  <mesh><boxGeometry args={[.9,.43,.16]}/>{metal("#182329")}</mesh><mesh position={[0,0,.1]}><boxGeometry args={[.78,.035,.025]}/>{glow()}</mesh>
 </group>)}
</group>;

const Terminal=({f,connected=false}:{f:number;connected?:boolean})=><group position={[0,.1,-1.8]} rotation={[0,Math.sin(f*.015)*.12,0]}>
 <mesh><boxGeometry args={[3.8,2.7,.2]}/>{metal("#121a1e")}</mesh>
 <mesh position={[0,.72,.13]}><boxGeometry args={[3.55,.48,.06]}/>{glow(connected?"#8cff24":"#a7b3b0")}</mesh>
 {Array.from({length:5},(_,i)=><mesh key={i} position={[-.95,-.05-i*.37,.14]}><boxGeometry args={[1.8-(i%2)*.4,.045,.025]}/><meshBasicMaterial color={connected?"#9bff32":"#d5e0dc"}/></mesh>)}
 <mesh position={[0,-.95,.18]}><boxGeometry args={[1.4,.32,.05]}/><meshBasicMaterial color={connected?"#69d820":"#a7194e"}/></mesh>
</group>;

const Web=({f}:{f:number})=><group position={[0,.1,-2]} rotation={[0,Math.sin(f*.01)*.12,0]}>
 <mesh><boxGeometry args={[4.2,3,.18]}/>{metal("#1b2528")}</mesh>
 <mesh position={[0,0,.11]}><planeGeometry args={[3.95,2.76]}/><meshBasicMaterial color="#eee9dc"/></mesh>
 <mesh position={[0,1.1,.14]}><boxGeometry args={[3.95,.42,.025]}/><meshBasicMaterial color="#15221e"/></mesh>
 <mesh position={[-.8,.15,.15]}><boxGeometry args={[1.75,1.25,.025]}/><meshBasicMaterial color="#b5a27d"/></mesh>
 <mesh position={[.95,.25,.16]}><boxGeometry args={[1.25,.11,.025]}/><meshBasicMaterial color="#283a2f"/></mesh>
 <mesh position={[.95,-.52,.16]}><boxGeometry args={[.8,.25,.04]}/>{glow("#8cd92c")}</mesh>
</group>;

function ObjectScene({s,f}:{s:number;f:number}) {
 if(s<3.5)return <Gpu f={f}/>; if(s<6.2)return <group><Chip f={f}/></group>;
 if(s<10.5)return <Chip f={f}/>; if(s<14.5)return <Terminal f={f}/>;
 if(s<19.2)return <Cup f={f}/>; if(s<21.5)return <Cup f={f} moon/>;
 if(s<25.5)return <Web f={f}/>; if(s<29.5)return <Files f={f}/>;
 if(s<33.2)return <Lens f={f}/>; if(s<36.5)return <Files f={f} done/>;
 if(s<40.5)return <Neural f={f}/>; if(s<43.5)return <Chip f={f}/>;
 if(s<47)return <Neural f={f}/>; if(s<50.5)return <Loop f={f}/>;
 if(s<54.5)return <Terminal f={f}/>; if(s<58)return <Terminal f={f} connected/>;
 if(s<61)return <Chip f={f}/>; return <Web f={f}/>;
}

const caps=[
[0,3.5,"NVIDIA JUST ARMED","EVERY DEVELOPER","A free alternative to Claude Code"],
[3.5,6.2,"A FREE ALTERNATIVE","TO CLAUDE CODE","Meet the open model behind it"],
[6.2,10.5,"THE AI IS CALLED","NEMOTRON 3 ULTRA","Inside OpenCode"],
[10.5,14.5,"INSIDE OPENCODE","OPEN-SOURCE AI CODING","A free, open-source tool that works like Claude Code"],
[14.5,19.2,"YOU TYPE ONE SENTENCE","MAKE A 3D WEBSITE","For a coffee shop on the Moon"],
[19.2,21.5,"TURN IT INTO","A WHOLE WEBSITE","From one simple prompt"],
[21.5,25.5,"THE AI DOESN'T WRITE IT IN ONE GO","IT WORKS THROUGH A TO-DO LIST","Planning each step before it builds"],
[25.5,29.5,"FIRST IT WRITES THE FILES","INDEX · HEADLINE · CUP · BEANS · MENU","Then it builds the page structure"],
[29.5,33.2,"THEN IT READS WHAT BROKE","MISSING FILE. TYPO. BAD TEXTURE.","It finds the issue and fixes it"],
[33.2,36.5,"IT FIXES IT","AND TICKS THE BOX","The task list moves forward"],
[36.5,40.5,"IF IT REMEMBERS EVERYTHING","EVERY FILE. EVERY ERROR.","A context window built for long coding tasks"],
[40.5,43.5,"NEMOTRON 3 ULTRA","UP TO 1 MILLION TOKENS","Enough context for a big codebase"],
[43.5,47,"MORE WORK PER RUN","5× THROUGHPUT","Compared with other open models"],
[47,50.5,"AN AGENTIC CODING LOOP","WRITE · FIX · READ · RUN","It repeats until the job is done"],
[50.5,54.5,"SETTING IT UP","TAKES THREE STEPS","Install OpenCode with one command"],
[54.5,58,"TYPE /CONNECT","PASTE A FREE API KEY","Connect your model provider"],
[58,61,"THEN PICK","NEMOTRON 3 ULTRA","Choose the model for your coding agent"],
[61,65,"OPEN MODELS CAN GO FURTHER","STRONG CODING PERFORMANCE","Compare models across real coding tasks"],
[65,67.2,"ONE SENTENCE","A WHOLE WEBSITE OUT","And it costs far less than you expect"],
[67.2,70.1,"FOLLOW + COMMENT “AI”","I'LL DM YOU THE STEP-BY-STEP SETUP","Follow this account and comment AI to receive the setup guide"]
] as const;

export const OriginalRebuild:React.FC=()=>{
 const f=useCurrentFrame(),{fps,width,height}=useVideoConfig(),s=f/fps;
 const cap=caps.find(c=>s>=c[0]&&s<c[1])??caps[caps.length-1];
 const local=(s-cap[0])/(cap[1]-cap[0]);
 const opacity=Math.min(interpolate(local,[0,.1],[0,1],cl),interpolate(local,[.88,1],[1,0],cl));
 const z=interpolate(s,[0,70],[9.2,7.6],{easing:Easing.inOut(Easing.cubic),...cl})+Math.sin(f*.045)*.22;
 const camX=Math.sin(f*.012)*.28+Math.sin(f*.043)*.07;
 const camY=.25+Math.sin(f*.019)*.12;
 const stageScale=1+Math.sin(f*.06)*.035;
 const stageTilt=Math.sin(f*.022)*.045;
 const gesture=s<10?1:s<25?2:s<47?1:2;
 return <div style={{flex:1,position:"relative",overflow:"hidden",background:D,fontFamily:"Arial,Helvetica,sans-serif"}}>
  <ThreeCanvas width={width} height={height} camera={{position:[camX,camY,z],fov:43,near:.1,far:100}} style={{width:"100%",height:"100%"}}>
   <Hall f={f}/><group rotation={[stageTilt,Math.sin(f*.016)*.055,Math.sin(f*.012)*.025]} scale={stageScale}><ObjectScene s={s} f={f}/></group><Guy f={f} g={gesture}/>
  </ThreeCanvas>
  <div style={{position:"absolute",inset:0,pointerEvents:"none",background:"linear-gradient(180deg,rgba(0,0,0,.62),transparent 23%,transparent 66%,rgba(0,0,0,.76))"}}/>
  <div style={{position:"absolute",top:72,left:58,right:58,display:"flex",justifyContent:"space-between",color:"rgba(230,255,221,.78)",fontSize:15,fontWeight:800,letterSpacing:3}}><span>NVIDIA / NEMOTRON 3 ULTRA</span><span>OPEN SOURCE AI</span></div>
  <div style={{position:"absolute",top:"12.5%",left:42,right:42,textAlign:"center",opacity}}>
   <div style={{fontSize:17,letterSpacing:5,color:G,fontWeight:900,marginBottom:16,textShadow:"0 2px 15px #000"}}>{cap[2]}</div>
   <div style={{fontSize:cap[3].length>29?38:cap[3].length>21?46:58,lineHeight:1.04,color:"#fff",fontWeight:900,letterSpacing:-1.3,textShadow:"0 4px 26px rgba(0,0,0,.95)"}}>{cap[3]}</div>
   <div style={{fontSize:19,color:"rgba(246,250,242,.9)",letterSpacing:.5,marginTop:16,textShadow:"0 2px 14px #000"}}>{cap[4]}</div>
  </div>
  <div style={{position:"absolute",bottom:86,left:58,right:58,display:"flex",justifyContent:"space-between",color:"rgba(230,255,221,.72)",fontSize:13,letterSpacing:2}}><span>OPENCODE × NEMOTRON</span><span>{s.toFixed(1)} / 70.0 SEC</span></div>
  <div style={{position:"absolute",bottom:62,left:58,right:58,height:3,background:"rgba(255,255,255,.18)"}}><div style={{height:"100%",width:(f/2100*100)+"%",background:G,boxShadow:"0 0 15px #8cff26"}}/></div>
 </div>;
};
