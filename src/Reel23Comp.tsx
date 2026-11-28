import React from "react";
import { AbsoluteFill, Audio, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { IEFE, IefeGridBg, IefeOutroCard, IefeOwlBug, IefeProgressBar, IefeSafeCaptions, jakarta, mono, secToFrame } from "./IefeChrome";
import cues from "../public/reel23/cues_reel23.json";

const HATS = [
  { name: "WHITE HAT", desc: "Pure facts & drop-off data", color: "#F5F5F3", sec: 12.912 },
  { name: "RED HAT", desc: "Gut feelings & UI trust", color: "#E63946", sec: 17.337 },
  { name: "BLACK HAT", desc: "Devil's advocate & cyber risk", color: "#64748B", sec: 22.137 },
  { name: "YELLOW HAT", desc: "Optimism & best-case upside", color: "#FFB800", sec: 27.1 },
  { name: "GREEN HAT", desc: "Creativity, wild features & pivots", color: "#10B981", sec: 31.125 },
  { name: "BLUE HAT", desc: "Conductor managing agenda & decision", color: "#00D4FF", sec: 35.5 },
];

const Scene1EgoClash: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 140 } });
  return (
    <AbsoluteFill style={{ padding: "190px 56px 500px 56px" }}>
      <div style={{ backgroundColor: IEFE.slate, border: `2.5px solid ${IEFE.amber}`, borderRadius: 22, padding: "24px", opacity: pop }}>
        <div style={{ fontFamily: mono, fontSize: 16, fontWeight: 700, color: IEFE.amber }}>EDWARD DE BONO // PARALLEL THINKING</div>
        <div style={{ fontFamily: jakarta, fontSize: 32, fontWeight: 800, color: IEFE.chalk, marginTop: 6 }}>
          6 Founders Arguing → 6 Thinking Hats
        </div>
        <div style={{ marginTop: 18, backgroundColor: IEFE.obsidian, border: `1.5px solid ${IEFE.cyan}`, borderRadius: 16, padding: "18px", fontFamily: jakarta, fontSize: 22, fontWeight: 700, color: IEFE.chalk }}>
          Instead of ego clashes, the whole team wears 1 color hat at a time!
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Scene2SixHats: React.FC = () => {
  const frame = useCurrentFrame();
  const baseSec = 12.912;
  return (
    <AbsoluteFill style={{ padding: "180px 52px 490px 52px" }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
        {HATS.map((h) => {
          const active = frame >= secToFrame(h.sec - baseSec);
          return (
            <div
              key={h.name}
              style={{
                backgroundColor: IEFE.slate,
                border: `2.5px solid ${active ? h.color : IEFE.border}`,
                borderRadius: 16,
                padding: "16px",
                opacity: active ? 1 : 0.28,
              }}
            >
              <div style={{ width: 28, height: 14, borderRadius: 4, backgroundColor: h.color, marginBottom: 8 }} />
              <div style={{ fontFamily: mono, fontSize: 16, fontWeight: 700, color: h.color }}>{h.name}</div>
              <div style={{ fontFamily: jakarta, fontSize: 19, fontWeight: 700, color: IEFE.chalk, marginTop: 4 }}>{h.desc}</div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

export const Reel23Comp: React.FC = () => {
  const s2 = secToFrame(12.912);
  const s3 = secToFrame(45.2);
  return (
    <AbsoluteFill style={{ backgroundColor: IEFE.obsidian }}>
      <IefeGridBg accent={IEFE.cyan} />
      <IefeOwlBug topicTag="IEFE // IT248 2.1" archetypeTag="6 THINKING HATS #23" accent={IEFE.cyan} />
      <Audio src={staticFile("reel23/vo_reel23.mp3")} volume={1.0} />
      <Audio src={staticFile("shared_assets/bgm_iefe.mp3")} volume={0.08} loop />
      {[0, s2, s3].map((f) => (
        <Sequence key={`t-${f}`} from={f} durationInFrames={35}>
          <Audio src={staticFile("shared_assets/sfx_sub_thud.wav")} volume={0.4} />
        </Sequence>
      ))}
      <Sequence from={0} durationInFrames={s2}><Scene1EgoClash /></Sequence>
      <Sequence from={s2} durationInFrames={s3 - s2}><Scene2SixHats /></Sequence>
      <Sequence from={s3} durationInFrames={1470 - s3}><IefeOutroCard takeaway="Cite All 6 Colors + 1 Crisp Keyword Each" /></Sequence>
      <IefeSafeCaptions cues={cues} accent={IEFE.cyan} />
      <IefeProgressBar accent={IEFE.cyan} />
    </AbsoluteFill>
  );
};
