import React from "react";
import { AbsoluteFill, Audio, Img, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { IEFE, IefeGridBg, IefeOutroCard, IefeOwlBug, IefeProgressBar, IefeSafeCaptions, jakarta, mono, secToFrame } from "./IefeChrome";
import cues from "../public/reel28/cues_reel28.json";

const STEPS = [
  { n: "STEP 1", t: "Observe Pain Points", d: "Bank queues & messy hostel bills", sec: 8.45, c: IEFE.amber },
  { n: "STEP 2", t: "Segment Users", d: "Who hurts most? Kathmandu commuters", sec: 15.912, c: IEFE.cyan },
  { n: "STEP 3", t: "Validate via Research", d: "Talk to real users & check data", sec: 22.462, c: IEFE.violet },
  { n: "STEP 4", t: "Quantify Willingness to Pay", d: "Will they pay NPR 200/month?", sec: 27.9, c: IEFE.emerald },
];

const Scene1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 140 } });
  return (
    <AbsoluteFill style={{ padding: "190px 56px 500px 56px" }}>
      <div style={{ backgroundColor: IEFE.slate, border: `2.5px solid ${IEFE.cyan}`, borderRadius: 22, padding: "24px", opacity: pop }}>
        <div style={{ fontFamily: mono, fontSize: 16, fontWeight: 700, color: IEFE.cyan }}>BLUEPRINT // 4-STEP PROCESS</div>
        <div style={{ fontFamily: jakarta, fontSize: 32, fontWeight: 800, color: IEFE.chalk, marginTop: 6 }}>
          Zero Clues → Validated Startup Idea
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Scene2Waypoints: React.FC = () => {
  const frame = useCurrentFrame();
  const base = 8.45;
  const trapOn = frame >= secToFrame(33.712 - base);
  return (
    <AbsoluteFill style={{ padding: "178px 52px 490px 52px" }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {STEPS.map((s) => {
          const on = frame >= secToFrame(s.sec - base);
          return (
            <div key={s.n} style={{ backgroundColor: IEFE.slate, border: `2px solid ${on ? s.c : IEFE.border}`, borderRadius: 14, padding: "12px 16px", opacity: on ? 1 : 0.28 }}>
              <div style={{ fontFamily: mono, fontSize: 13, fontWeight: 700, color: s.c }}>{s.n}</div>
              <div style={{ fontFamily: jakarta, fontSize: 21, fontWeight: 800, color: IEFE.chalk }}>{s.t}: <span style={{ fontWeight: 600, color: IEFE.grey }}>{s.d}</span></div>
            </div>
          );
        })}
      </div>
      {trapOn && (
        <div style={{ marginTop: 12, backgroundColor: "rgba(230,57,70,0.14)", border: `2px solid ${IEFE.red}`, borderRadius: 14, padding: "12px 16px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span style={{ fontFamily: jakarta, fontSize: 20, fontWeight: 800, color: IEFE.chalk }}>Trap: Compliments are free, payments are proof!</span>
          <Img src={staticFile("shared_assets/sticker_trap.png")} style={{ width: 66, height: 66, objectFit: "contain" }} />
        </div>
      )}
    </AbsoluteFill>
  );
};

export const Reel28Comp: React.FC = () => {
  const s2 = secToFrame(8.45);
  const s3 = secToFrame(41.112);
  return (
    <AbsoluteFill style={{ backgroundColor: IEFE.obsidian }}>
      <IefeGridBg accent={IEFE.cyan} />
      <IefeOwlBug topicTag="IEFE // IT248 2.2" archetypeTag="4-STEP PROCESS #28" accent={IEFE.cyan} />
      <Audio src={staticFile("reel28/vo_reel28.mp3")} volume={1.0} />
      <Audio src={staticFile("shared_assets/bgm_tactical.mp3")} volume={0.08} loop />
      {[0, s2, s3].map((f) => (
        <Sequence key={`t-${f}`} from={f} durationInFrames={35}>
          <Audio src={staticFile("shared_assets/sfx_sub_thud.wav")} volume={0.4} />
        </Sequence>
      ))}
      <Sequence from={0} durationInFrames={s2}><Scene1Hook /></Sequence>
      <Sequence from={s2} durationInFrames={s3 - s2}><Scene2Waypoints /></Sequence>
      <Sequence from={s3} durationInFrames={1350 - s3}><IefeOutroCard takeaway="Observe -> Segment -> Validate -> Willingness to Pay" /></Sequence>
      <IefeSafeCaptions cues={cues} accent={IEFE.cyan} />
      <IefeProgressBar accent={IEFE.cyan} />
    </AbsoluteFill>
  );
};
