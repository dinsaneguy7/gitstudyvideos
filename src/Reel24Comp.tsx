import React from "react";
import { AbsoluteFill, Audio, Img, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { BrandBadge, IEFE, IefeGridBg, IefeOutroCard, IefeOwlBug, IefeProgressBar, IefeSafeCaptions, jakarta, mono, secToFrame } from "./IefeChrome";
import cues from "../public/reel24/cues_reel24.json";

const Scene1DesignHook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 140 } });
  return (
    <AbsoluteFill style={{ padding: "190px 56px 500px 56px" }}>
      <div style={{ backgroundColor: IEFE.slate, border: `2.5px solid ${IEFE.amber}`, borderRadius: 22, padding: "24px", opacity: pop }}>
        <div style={{ fontFamily: mono, fontSize: 16, fontWeight: 700, color: IEFE.amber }}>IDEO & STANFORD D.SCHOOL</div>
        <div style={{ fontFamily: jakarta, fontSize: 32, fontWeight: 800, color: IEFE.chalk, marginTop: 6 }}>
          Human Pain Before Line 1 of Code
        </div>
        <div style={{ marginTop: 18, backgroundColor: IEFE.obsidian, border: `1.5px solid ${IEFE.cyan}`, borderRadius: 16, padding: "18px", fontFamily: jakarta, fontSize: 22, fontWeight: 700, color: IEFE.chalk }}>
          Design Thinking = Human-centered, iterative innovation.
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Scene2ThreeLenses: React.FC = () => {
  const frame = useCurrentFrame();
  const base = 13.8;
  const l1 = frame >= secToFrame(13.8 - base);
  const l2 = frame >= secToFrame(20.4 - base);
  const l3 = frame >= secToFrame(25.113 - base);
  const trap = frame >= secToFrame(29.238 - base);
  const brands = frame >= secToFrame(37.312 - base);
  return (
    <AbsoluteFill style={{ padding: "180px 52px 490px 52px" }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10 }}>
        {[
          { t: "Desirability", s: "Do humans want it?", c: IEFE.red, on: l1 },
          { t: "Feasibility", s: "Can we build it?", c: IEFE.cyan, on: l2 },
          { t: "Viability", s: "Does it make money?", c: IEFE.emerald, on: l3 },
        ].map((x) => (
          <div key={x.t} style={{ backgroundColor: IEFE.slate, border: `2px solid ${x.on ? x.c : IEFE.border}`, borderRadius: 16, padding: "14px", opacity: x.on ? 1 : 0.3 }}>
            <div style={{ fontFamily: mono, fontSize: 14, color: x.c, fontWeight: 700 }}>{x.t.toUpperCase()}</div>
            <div style={{ fontFamily: jakarta, fontSize: 18, fontWeight: 700, color: IEFE.chalk, marginTop: 6 }}>{x.s}</div>
          </div>
        ))}
      </div>
      {trap && (
        <div style={{ marginTop: 14, backgroundColor: "rgba(230,57,70,0.12)", border: `2px solid ${IEFE.red}`, borderRadius: 16, padding: "14px 18px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span style={{ fontFamily: jakarta, fontSize: 20, fontWeight: 800, color: IEFE.chalk, maxWidth: "74%" }}>
            Trap: Skipping Desirability = Snow-shovel app in Kathmandu!
          </span>
          <Img src={staticFile("shared_assets/sticker_trap.png")} style={{ width: 72, height: 72, objectFit: "contain" }} />
        </div>
      )}
      {brands && (
        <div style={{ marginTop: 14, display: "flex", gap: 10 }}>
          <BrandBadge label="Airbnb" color={IEFE.red} />
          <BrandBadge label="Apple" color={IEFE.chalk} />
        </div>
      )}
    </AbsoluteFill>
  );
};

export const Reel24Comp: React.FC = () => {
  const s2 = secToFrame(13.8);
  const s3 = secToFrame(41.6);
  return (
    <AbsoluteFill style={{ backgroundColor: IEFE.obsidian }}>
      <IefeGridBg accent={IEFE.amber} />
      <IefeOwlBug topicTag="IEFE // IT248 2.1" archetypeTag="3-LENS TRIPOD #24" accent={IEFE.amber} />
      <Audio src={staticFile("reel24/vo_reel24.mp3")} volume={1.0} />
      <Audio src={staticFile("shared_assets/bgm_synth.mp3")} volume={0.08} loop />
      {[0, s2, s3].map((f) => (
        <Sequence key={`t-${f}`} from={f} durationInFrames={35}>
          <Audio src={staticFile("shared_assets/sfx_sub_thud.wav")} volume={0.4} />
        </Sequence>
      ))}
      <Sequence from={0} durationInFrames={s2}><Scene1DesignHook /></Sequence>
      <Sequence from={s2} durationInFrames={s3 - s2}><Scene2ThreeLenses /></Sequence>
      <Sequence from={s3} durationInFrames={1365 - s3}><IefeOutroCard takeaway="Design Thinking = Desirability + Feasibility + Viability" /></Sequence>
      <IefeSafeCaptions cues={cues} accent={IEFE.amber} />
      <IefeProgressBar accent={IEFE.amber} />
    </AbsoluteFill>
  );
};
