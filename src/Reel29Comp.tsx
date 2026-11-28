import React from "react";
import { AbsoluteFill, Audio, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { BrandBadge, IEFE, IefeGridBg, IefeOutroCard, IefeOwlBug, IefeProgressBar, IefeSafeCaptions, jakarta, mono, secToFrame } from "./IefeChrome";
import cues from "../public/reel29/cues_reel29.json";

const Scene1Debate: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 140 } });
  return (
    <AbsoluteFill style={{ padding: "190px 56px 500px 56px" }}>
      <div style={{ backgroundColor: IEFE.slate, border: `2.5px solid ${IEFE.amber}`, borderRadius: 22, padding: "24px", opacity: pop }}>
        <div style={{ fontFamily: mono, fontSize: 16, fontWeight: 700, color: IEFE.amber }}>RESEARCH DUEL // 4 OF 5</div>
        <div style={{ fontFamily: jakarta, fontSize: 32, fontWeight: 800, color: IEFE.chalk, marginTop: 6 }}>
          Free PDF at Midnight vs. 20 New Road Interviews
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Scene2Clash: React.FC = () => {
  const frame = useCurrentFrame();
  const base = 8.425;
  const secOn = frame >= secToFrame(16.613 - base);
  const ruleOn = frame >= secToFrame(31.887 - base);
  return (
    <AbsoluteFill style={{ padding: "180px 52px 490px 52px" }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
        <div style={{ backgroundColor: IEFE.slate, border: `2.5px solid ${IEFE.emerald}`, borderRadius: 18, padding: "16px" }}>
          <div style={{ fontFamily: mono, fontSize: 15, color: IEFE.emerald, fontWeight: 700 }}>PRIMARY</div>
          <div style={{ fontFamily: jakarta, fontSize: 20, fontWeight: 800, color: IEFE.chalk, marginTop: 8 }}>Fresh Firsthand Data</div>
          <div style={{ fontFamily: jakarta, fontSize: 17, color: IEFE.grey, marginTop: 6 }}>Interviews, surveys, live observation</div>
        </div>
        <div style={{ backgroundColor: IEFE.slate, border: `2.5px solid ${IEFE.cyan}`, borderRadius: 18, padding: "16px", opacity: secOn ? 1 : 0.3 }}>
          <div style={{ fontFamily: mono, fontSize: 15, color: IEFE.cyan, fontWeight: 700 }}>SECONDARY</div>
          <div style={{ fontFamily: jakarta, fontSize: 20, fontWeight: 800, color: IEFE.chalk, marginTop: 8 }}>Existing Reports</div>
          <div style={{ marginTop: 10 }}><BrandBadge label="NRB Reports" color={IEFE.cyan} /></div>
        </div>
      </div>
      {ruleOn && (
        <div style={{ marginTop: 16, backgroundColor: IEFE.obsidian, border: `2px solid ${IEFE.amber}`, borderRadius: 16, padding: "16px", fontFamily: jakarta, fontSize: 21, fontWeight: 800, color: IEFE.chalk }}>
          5-Mark Rule: Start with Secondary (big picture) → Run Primary (validate niche)!
        </div>
      )}
    </AbsoluteFill>
  );
};

export const Reel29Comp: React.FC = () => {
  const s2 = secToFrame(8.425);
  const s3 = secToFrame(39.087);
  return (
    <AbsoluteFill style={{ backgroundColor: IEFE.obsidian }}>
      <IefeGridBg accent={IEFE.amber} />
      <IefeOwlBug topicTag="IEFE // IT248 2.2" archetypeTag="RESEARCH DUEL #29" accent={IEFE.amber} />
      <Audio src={staticFile("reel29/vo_reel29.mp3")} volume={1.0} />
      <Audio src={staticFile("shared_assets/bgm_arena.mp3")} volume={0.08} loop />
      {[0, s2, s3].map((f) => (
        <Sequence key={`t-${f}`} from={f} durationInFrames={35}>
          <Audio src={staticFile("shared_assets/sfx_sub_thud.wav")} volume={0.4} />
        </Sequence>
      ))}
      <Sequence from={0} durationInFrames={s2}><Scene1Debate /></Sequence>
      <Sequence from={s2} durationInFrames={s3 - s2}><Scene2Clash /></Sequence>
      <Sequence from={s3} durationInFrames={1275 - s3}><IefeOutroCard takeaway="Secondary First (Macro) -> Primary Second (Niche Truth)" /></Sequence>
      <IefeSafeCaptions cues={cues} accent={IEFE.amber} />
      <IefeProgressBar accent={IEFE.amber} />
    </AbsoluteFill>
  );
};
