import React from "react";
import { AbsoluteFill, Audio, Img, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Bus } from "lucide-react";
import { BrandBadge, IEFE, IefeGridBg, IefeOutroCard, IefeOwlBug, IefeProgressBar, IefeSafeCaptions, jakarta, mono, secToFrame } from "./IefeChrome";
import cues from "../public/reel20/cues_reel20.json";

const PROMPTS = [
  { letter: "S", name: "Substitute", desc: "Paper tickets → eSewa QR passes", sec: 13.137, brand: "eSewa", color: IEFE.emerald },
  { letter: "C", name: "Combine", desc: "Live GPS + Ncell SMS alerts", sec: 20.85, brand: "Ncell", color: IEFE.violet },
  { letter: "A", name: "Adapt", desc: "Copy Uber's upfront fare screen", sec: 25.913, brand: "Uber", color: IEFE.chalk },
  { letter: "M", name: "Modify", desc: "Add ladies & student seat filters", sec: 29.85, color: IEFE.cyan },
  { letter: "P", name: "Put to Use", desc: "Empty night buses → parcel logistics", sec: 34.112, color: IEFE.amber },
  { letter: "E", name: "Eliminate", desc: "Kill cash-change conductor fights", sec: 39.05, color: IEFE.red },
  { letter: "R", name: "Reverse", desc: "Pre-book seats before leaving park", sec: 43.237, color: IEFE.emerald },
];

const Scene1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 140 } });
  return (
    <AbsoluteFill style={{ padding: "190px 56px 500px 56px" }}>
      <div style={{ backgroundColor: IEFE.slate, border: `2.5px solid ${IEFE.amber}`, borderRadius: 22, padding: "24px", opacity: pop }}>
        <div style={{ fontFamily: mono, fontSize: 16, fontWeight: 700, color: IEFE.amber }}>COLD OPEN // BOB EBERLE'S SCAMPER</div>
        <div style={{ fontFamily: jakarta, fontSize: 32, fontWeight: 800, color: IEFE.chalk, marginTop: 6 }}>
          Remix a Boring Kathmandu Bus!
        </div>
        <div style={{ marginTop: 20, backgroundColor: IEFE.obsidian, border: `2px solid ${IEFE.cyan}`, borderRadius: 18, padding: "24px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <Bus size={52} color={IEFE.amber} />
            <div style={{ fontFamily: jakarta, fontSize: 24, fontWeight: 800, color: IEFE.chalk }}>
              7 Prompts = 1 Fresh Startup
            </div>
          </div>
          <Img src={staticFile("shared_assets/sticker_smirk.png")} style={{ width: 82, height: 82, objectFit: "contain" }} />
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Scene2ScamperGrid: React.FC = () => {
  const frame = useCurrentFrame();
  const baseSec = 13.137;
  return (
    <AbsoluteFill style={{ padding: "175px 48px 490px 48px" }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 9 }}>
        {PROMPTS.map((p) => {
          const active = frame >= secToFrame(p.sec - baseSec);
          return (
            <div
              key={p.letter}
              style={{
                backgroundColor: IEFE.slate,
                border: `2px solid ${active ? p.color : IEFE.border}`,
                borderRadius: 14,
                padding: "10px 14px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                opacity: active ? 1 : 0.28,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{ width: 38, height: 38, borderRadius: 10, backgroundColor: p.color, color: IEFE.obsidian, fontFamily: mono, fontSize: 22, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  {p.letter}
                </div>
                <div>
                  <div style={{ fontFamily: jakarta, fontSize: 20, fontWeight: 800, color: IEFE.chalk }}>
                    {p.name}: <span style={{ fontWeight: 600, color: IEFE.grey }}>{p.desc}</span>
                  </div>
                </div>
              </div>
              {p.brand && active ? <BrandBadge label={p.brand} color={p.color} /> : null}
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

export const Reel20Comp: React.FC = () => {
  const s2 = secToFrame(13.137);
  const s3 = secToFrame(48.25);
  return (
    <AbsoluteFill style={{ backgroundColor: IEFE.obsidian }}>
      <IefeGridBg accent={IEFE.amber} />
      <IefeOwlBug topicTag="IEFE // IT248 2.1" archetypeTag="SCAMPER MATRIX #20" accent={IEFE.amber} />
      <Audio src={staticFile("reel20/vo_reel20.mp3")} volume={1.0} />
      <Audio src={staticFile("shared_assets/bgm_arena.mp3")} volume={0.08} loop />
      {[0, s2, s3].map((f) => (
        <Sequence key={`t-${f}`} from={f} durationInFrames={35}>
          <Audio src={staticFile("shared_assets/sfx_sub_thud.wav")} volume={0.4} />
        </Sequence>
      ))}
      <Sequence from={0} durationInFrames={s2}><Scene1Hook /></Sequence>
      <Sequence from={s2} durationInFrames={s3 - s2}><Scene2ScamperGrid /></Sequence>
      <Sequence from={s3} durationInFrames={1575 - s3}><IefeOutroCard takeaway="SCAMPER = Substitute, Combine, Adapt, Modify, Put, Eliminate, Reverse" /></Sequence>
      <IefeSafeCaptions cues={cues} accent={IEFE.amber} />
      <IefeProgressBar accent={IEFE.amber} />
    </AbsoluteFill>
  );
};
