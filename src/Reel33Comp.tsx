import React from "react";
import { AbsoluteFill, Audio, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { IEFE, IefeGridBg, IefeOutroCard, IefeOwlBug, IefeProgressBar, IefeSafeCaptions, jakarta, mono, secToFrame } from "./IefeChrome";
import cues from "../public/reel33/cues_reel33.json";

const Scene1Concentric: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 140 } });
  const somOn = frame >= secToFrame(8.15);
  return (
    <AbsoluteFill style={{ padding: "180px 52px 490px 52px" }}>
      <div style={{ backgroundColor: IEFE.slate, border: `2.5px solid ${IEFE.amber}`, borderRadius: 22, padding: "22px", opacity: pop, display: "flex", flexDirection: "column", alignItems: "center" }}>
        <div style={{ fontFamily: mono, fontSize: 16, fontWeight: 700, color: IEFE.amber }}>CONCENTRIC FUNNEL // TAM → SAM → SOM</div>
        <svg width={440} height={360} viewBox="0 0 440 360" style={{ marginTop: 10 }}>
          <circle cx={220} cy={180} r={160} fill="rgba(140,150,166,0.12)" stroke={IEFE.grey} strokeWidth={3} />
          <text x={220} y={48} textAnchor="middle" fill={IEFE.grey} fontFamily={mono} fontSize={18} fontWeight={700}>TAM (ALL)</text>
          <circle cx={220} cy={195} r={112} fill="rgba(0,212,255,0.14)" stroke={IEFE.cyan} strokeWidth={3} />
          <text x={220} y={114} textAnchor="middle" fill={IEFE.cyan} fontFamily={mono} fontSize={18} fontWeight={700}>SAM (500 KTM)</text>
          <circle cx={220} cy={220} r={64} fill={somOn ? "rgba(16,185,129,0.28)" : "rgba(16,185,129,0.08)"} stroke={IEFE.emerald} strokeWidth={4} />
          <text x={220} y={218} textAnchor="middle" fill={IEFE.chalk} fontFamily={mono} fontSize={18} fontWeight={700}>SOM</text>
          <text x={220} y={240} textAnchor="middle" fill={IEFE.emerald} fontFamily={mono} fontSize={15} fontWeight={700}>50 (10%)</text>
        </svg>
      </div>
    </AbsoluteFill>
  );
};

const Scene2SomExample: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 140 } });
  return (
    <AbsoluteFill style={{ padding: "190px 56px 500px 56px" }}>
      <div style={{ backgroundColor: IEFE.slate, border: `2.5px solid ${IEFE.emerald}`, borderRadius: 22, padding: "24px", opacity: pop }}>
        <div style={{ fontFamily: mono, fontSize: 16, fontWeight: 700, color: IEFE.emerald }}>SOM // YEAR 1–3 REALISTIC SLICE</div>
        <div style={{ fontFamily: jakarta, fontSize: 28, fontWeight: 800, color: IEFE.chalk, marginTop: 8 }}>
          500 KTM Hostels × 3 Sales Reps = 50 Hostels (10%)
        </div>
        <div style={{ marginTop: 18, backgroundColor: IEFE.obsidian, border: `2px solid ${IEFE.amber}`, borderRadius: 14, padding: "16px", fontFamily: jakarta, fontSize: 21, fontWeight: 700, color: IEFE.chalk }}>
          Exam Gold: Draw the 3 concentric circles + label TAM, SAM, SOM + realistic Year-1 capacity!
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const Reel33Comp: React.FC = () => {
  const s2 = secToFrame(20.637);
  const s3 = secToFrame(38.938);
  return (
    <AbsoluteFill style={{ backgroundColor: IEFE.obsidian }}>
      <IefeGridBg accent={IEFE.emerald} />
      <IefeOwlBug topicTag="IEFE // IT248 2.2" archetypeTag="CONCENTRIC FUNNEL #33" accent={IEFE.emerald} />
      <Audio src={staticFile("reel33/vo_reel33.mp3")} volume={1.0} />
      <Audio src={staticFile("shared_assets/bgm_iefe.mp3")} volume={0.08} loop />
      {[0, s2, s3].map((f) => (
        <Sequence key={`t-${f}`} from={f} durationInFrames={35}>
          <Audio src={staticFile("shared_assets/sfx_sub_thud.wav")} volume={0.4} />
        </Sequence>
      ))}
      <Sequence from={0} durationInFrames={s2}><Scene1Concentric /></Sequence>
      <Sequence from={s2} durationInFrames={s3 - s2}><Scene2SomExample /></Sequence>
      <Sequence from={s3} durationInFrames={1290 - s3}><IefeOutroCard takeaway="Draw 3 Concentric Circles: TAM -> SAM -> SOM" /></Sequence>
      <IefeSafeCaptions cues={cues} accent={IEFE.emerald} />
      <IefeProgressBar accent={IEFE.emerald} />
    </AbsoluteFill>
  );
};
