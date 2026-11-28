import React from "react";
import { AbsoluteFill, Audio, Img, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { IEFE, IefeGridBg, IefeOutroCard, IefeOwlBug, IefeProgressBar, IefeSafeCaptions, jakarta, mono, secToFrame } from "./IefeChrome";
import cues from "../public/reel34/cues_reel34.json";

const Scene1Triad: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 140 } });
  const f1 = frame >= secToFrame(15.637);
  const f2 = frame >= secToFrame(20.887);
  const f3 = frame >= secToFrame(26.887);
  return (
    <AbsoluteFill style={{ padding: "185px 52px 490px 52px" }}>
      <div style={{ backgroundColor: IEFE.slate, border: `2.5px solid ${IEFE.amber}`, borderRadius: 22, padding: "22px", opacity: pop }}>
        <div style={{ fontFamily: mono, fontSize: 16, fontWeight: 700, color: IEFE.amber }}>DFV TRIAD // 3 EVALUATION FILTERS</div>
        <div style={{ fontFamily: jakarta, fontSize: 28, fontWeight: 800, color: IEFE.chalk, marginTop: 6 }}>
          Fail Even 1 Filter = Launch Crash!
        </div>
        <div style={{ marginTop: 14, display: "flex", flexDirection: "column", gap: 10 }}>
          <div style={{ backgroundColor: IEFE.obsidian, border: `2px solid ${f1 ? IEFE.emerald : IEFE.border}`, borderRadius: 14, padding: "12px 16px", opacity: f1 ? 1 : 0.35 }}>
            <div style={{ fontFamily: jakarta, fontSize: 21, fontWeight: 800, color: IEFE.emerald }}>1. Desirability: Do customers urgently want it?</div>
          </div>
          <div style={{ backgroundColor: IEFE.obsidian, border: `2px solid ${f2 ? IEFE.cyan : IEFE.border}`, borderRadius: 14, padding: "12px 16px", opacity: f2 ? 1 : 0.35 }}>
            <div style={{ fontFamily: jakarta, fontSize: 21, fontWeight: 800, color: IEFE.cyan }}>2. Feasibility: Can your BIM team build & run it?</div>
          </div>
          <div style={{ backgroundColor: IEFE.obsidian, border: `2px solid ${f3 ? IEFE.amber : IEFE.border}`, borderRadius: 14, padding: "12px 16px", opacity: f3 ? 1 : 0.35 }}>
            <div style={{ fontFamily: jakarta, fontSize: 21, fontWeight: 800, color: IEFE.amber }}>3. Viability: Do unit economics make profit?</div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Scene2DronePizza: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 140 } });
  return (
    <AbsoluteFill style={{ padding: "190px 56px 500px 56px" }}>
      <div style={{ backgroundColor: IEFE.slate, border: `2.5px solid ${IEFE.red}`, borderRadius: 22, padding: "24px", opacity: pop }}>
        <div style={{ fontFamily: mono, fontSize: 16, fontWeight: 700, color: IEFE.red }}>NEPAL TRAP // DRONE PIZZA IN KATHMANDU</div>
        <div style={{ marginTop: 16, display: "flex", alignItems: "center", justifyContent: "space-between", backgroundColor: "rgba(230,57,70,0.12)", border: `2px solid ${IEFE.red}`, borderRadius: 16, padding: "16px 20px" }}>
          <div style={{ fontFamily: jakarta, fontSize: 22, fontWeight: 800, color: IEFE.chalk, maxWidth: "74%" }}>
            High Desirability ✓ — Fails Feasibility & Viability (wires, weather, cost) ✗
          </div>
          <Img src={staticFile("shared_assets/sticker_trap.png")} style={{ width: 82, height: 82, objectFit: "contain" }} />
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const Reel34Comp: React.FC = () => {
  const s2 = secToFrame(33.188);
  const s3 = secToFrame(43.938);
  return (
    <AbsoluteFill style={{ backgroundColor: IEFE.obsidian }}>
      <IefeGridBg accent={IEFE.red} />
      <IefeOwlBug topicTag="IEFE // IT248 2.2" archetypeTag="DFV GATE AUDIT #34" accent={IEFE.red} />
      <Audio src={staticFile("reel34/vo_reel34.mp3")} volume={1.0} />
      <Audio src={staticFile("shared_assets/bgm_arena.mp3")} volume={0.08} loop />
      {[0, s2, s3].map((f) => (
        <Sequence key={`t-${f}`} from={f} durationInFrames={35}>
          <Audio src={staticFile("shared_assets/sfx_sub_thud.wav")} volume={0.4} />
        </Sequence>
      ))}
      <Sequence from={0} durationInFrames={s2}><Scene1Triad /></Sequence>
      <Sequence from={s2} durationInFrames={s3 - s2}><Scene2DronePizza /></Sequence>
      <Sequence from={s3} durationInFrames={1440 - s3}><IefeOutroCard takeaway="Pass All 3 DFV Gates: Desirable + Feasible + Viable" /></Sequence>
      <IefeSafeCaptions cues={cues} accent={IEFE.red} />
      <IefeProgressBar accent={IEFE.red} />
    </AbsoluteFill>
  );
};
