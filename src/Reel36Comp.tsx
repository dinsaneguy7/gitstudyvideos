import React from "react";
import { AbsoluteFill, Audio, Img, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { BrandBadge, IEFE, IefeGridBg, IefeOutroCard, IefeOwlBug, IefeProgressBar, IefeSafeCaptions, jakarta, mono, secToFrame } from "./IefeChrome";
import cues from "../public/reel36/cues_reel36.json";

const PIPELINE = [
  { s: "1. OBSERVE", d: "Hostels track rent & mess in paper registers", sec: 12.312, c: IEFE.amber },
  { s: "2. RESEARCH", d: "20 Mom-Test interviews with hostel wardens", sec: 18.288, c: IEFE.cyan },
  { s: "3. SIZE", d: "Map TAM → SAM → 50-Hostel SOM", sec: 24.312, c: IEFE.violet },
  { s: "4. SCREEN & GO", d: "DFV Pass + LTV > 3×CAC + Khalti Auto-Pay", sec: 30.9, c: IEFE.emerald, brand: "Khalti" },
];

const Scene1Intro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 140 } });
  return (
    <AbsoluteFill style={{ padding: "190px 56px 500px 56px" }}>
      <div style={{ backgroundColor: IEFE.slate, border: `2.5px solid ${IEFE.amber}`, borderRadius: 22, padding: "24px", opacity: pop }}>
        <div style={{ fontFamily: mono, fontSize: 16, fontWeight: 700, color: IEFE.amber }}>10-MARK MASTER BLUEPRINT</div>
        <div style={{ fontFamily: jakarta, fontSize: 32, fontWeight: 800, color: IEFE.chalk, marginTop: 6 }}>
          Kathmandu Hostel SaaS Pipeline
        </div>
        <div style={{ marginTop: 18, backgroundColor: IEFE.obsidian, border: `1.5px solid ${IEFE.emerald}`, borderRadius: 14, padding: "14px 18px", fontFamily: jakarta, fontSize: 21, fontWeight: 700, color: IEFE.chalk }}>
          Observe → Research → Size → Screen & Go!
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Scene2Pipeline: React.FC = () => {
  const frame = useCurrentFrame();
  const base = 12.312;
  return (
    <AbsoluteFill style={{ padding: "178px 52px 490px 52px" }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {PIPELINE.map((p) => {
          const on = frame >= secToFrame(p.sec - base);
          return (
            <div key={p.s} style={{ backgroundColor: IEFE.slate, border: `2px solid ${on ? p.c : IEFE.border}`, borderRadius: 14, padding: "12px 16px", display: "flex", alignItems: "center", justifyContent: "space-between", opacity: on ? 1 : 0.28 }}>
              <div>
                <div style={{ fontFamily: mono, fontSize: 14, fontWeight: 700, color: p.c }}>{p.s}</div>
                <div style={{ fontFamily: jakarta, fontSize: 19, fontWeight: 800, color: IEFE.chalk }}>{p.d}</div>
              </div>
              {p.brand && on ? <BrandBadge label={p.brand} color={p.c} /> : null}
            </div>
          );
        })}
      </div>
      {frame >= secToFrame(39.95 - base) && (
        <div style={{ marginTop: 12, backgroundColor: IEFE.obsidian, border: `2px solid ${IEFE.amber}`, borderRadius: 14, padding: "12px 16px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span style={{ fontFamily: jakarta, fontSize: 20, fontWeight: 800, color: IEFE.chalk }}>Draw this 4-box pipeline for 10/10!</span>
          <Img src={staticFile("shared_assets/sticker_boss.png")} style={{ width: 66, height: 66, objectFit: "contain" }} />
        </div>
      )}
    </AbsoluteFill>
  );
};

export const Reel36Comp: React.FC = () => {
  const s2 = secToFrame(12.312);
  const s3 = secToFrame(45.05);
  return (
    <AbsoluteFill style={{ backgroundColor: IEFE.obsidian }}>
      <IefeGridBg accent={IEFE.amber} />
      <IefeOwlBug topicTag="IEFE // IT248 2.2" archetypeTag="MASTER PIPELINE #36" accent={IEFE.amber} />
      <Audio src={staticFile("reel36/vo_reel36.mp3")} volume={1.0} />
      <Audio src={staticFile("shared_assets/bgm_iefe.mp3")} volume={0.08} loop />
      {[0, s2, s3].map((f) => (
        <Sequence key={`t-${f}`} from={f} durationInFrames={35}>
          <Audio src={staticFile("shared_assets/sfx_sub_thud.wav")} volume={0.4} />
        </Sequence>
      ))}
      <Sequence from={0} durationInFrames={s2}><Scene1Intro /></Sequence>
      <Sequence from={s2} durationInFrames={s3 - s2}><Scene2Pipeline /></Sequence>
      <Sequence from={s3} durationInFrames={1470 - s3}><IefeOutroCard takeaway="Observe -> Research -> Size -> Screen & Go = 10/10" /></Sequence>
      <IefeSafeCaptions cues={cues} accent={IEFE.amber} />
      <IefeProgressBar accent={IEFE.amber} />
    </AbsoluteFill>
  );
};
