import React from "react";
import { AbsoluteFill, Audio, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { IEFE, IefeGridBg, IefeOutroCard, IefeOwlBug, IefeProgressBar, IefeSafeCaptions, jakarta, mono, secToFrame } from "./IefeChrome";
import cues from "../public/reel35/cues_reel35.json";

const Scene1CashBurn: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 140 } });
  return (
    <AbsoluteFill style={{ padding: "190px 56px 500px 56px" }}>
      <div style={{ backgroundColor: IEFE.slate, border: `2.5px solid ${IEFE.red}`, borderRadius: 22, padding: "24px", opacity: pop }}>
        <div style={{ fontFamily: mono, fontSize: 16, fontWeight: 700, color: IEFE.red }}>UNIT ECONOMICS // CASH BURN TRAP</div>
        <div style={{ fontFamily: jakarta, fontSize: 30, fontWeight: 800, color: IEFE.chalk, marginTop: 6 }}>
          Spend NPR 500 Ads → Earn NPR 200 User = Broke!
        </div>
        <div style={{ marginTop: 18, backgroundColor: IEFE.obsidian, border: `2px solid ${IEFE.amber}`, borderRadius: 16, padding: "16px 20px", fontFamily: mono, fontSize: 22, fontWeight: 700, color: IEFE.amber, textAlign: "center" }}>
          GOLDEN RATIO: LTV &gt; 3 × CAC
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Scene2PillarsAndBars: React.FC = () => {
  const frame = useCurrentFrame();
  const base = 15.05;
  const ratioOn = frame >= secToFrame(23.45 - base);
  const exOn = frame >= secToFrame(30.462 - base);
  const ltvH = interpolate(frame, [secToFrame(30.462 - base), secToFrame(30.462 - base) + 22], [0, 180], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const cacH = interpolate(frame, [secToFrame(30.462 - base), secToFrame(30.462 - base) + 22], [0, 56], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ padding: "178px 52px 490px 52px" }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
        {["1. Market Demand", "2. Tech Feasibility", "3. Competitive Edge", "4. Financial Viability"].map((p) => (
          <div key={p} style={{ backgroundColor: IEFE.slate, border: `1.5px solid ${IEFE.cyan}`, borderRadius: 12, padding: "10px 12px", fontFamily: jakarta, fontSize: 18, fontWeight: 800, color: IEFE.chalk }}>
            {p}
          </div>
        ))}
      </div>
      {ratioOn && (
        <div style={{ marginTop: 14, backgroundColor: IEFE.slate, border: `2px solid ${IEFE.emerald}`, borderRadius: 18, padding: "16px", display: "flex", justifyContent: "space-around", alignItems: "flex-end", height: 260 }}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
            <div style={{ fontFamily: mono, fontSize: 15, color: IEFE.amber, fontWeight: 700 }}>CAC: NPR 800</div>
            <div style={{ width: 110, height: exOn ? cacH : 40, backgroundColor: IEFE.amber, borderRadius: "10px 10px 0 0" }} />
          </div>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
            <div style={{ fontFamily: mono, fontSize: 15, color: IEFE.emerald, fontWeight: 700 }}>LTV: NPR 3,000 (3.75× ✓)</div>
            <div style={{ width: 110, height: exOn ? ltvH : 120, backgroundColor: IEFE.emerald, borderRadius: "10px 10px 0 0" }} />
          </div>
          <Img src={staticFile("shared_assets/sticker_win.png")} style={{ width: 76, height: 76, objectFit: "contain" }} />
        </div>
      )}
    </AbsoluteFill>
  );
};

export const Reel35Comp: React.FC = () => {
  const s2 = secToFrame(15.05);
  const s3 = secToFrame(38.2);
  return (
    <AbsoluteFill style={{ backgroundColor: IEFE.obsidian }}>
      <IefeGridBg accent={IEFE.emerald} />
      <IefeOwlBug topicTag="IEFE // IT248 2.2" archetypeTag="UNIT METRICS #35" accent={IEFE.emerald} />
      <Audio src={staticFile("reel35/vo_reel35.mp3")} volume={1.0} />
      <Audio src={staticFile("shared_assets/bgm_synth.mp3")} volume={0.08} loop />
      {[0, s2, s3].map((f) => (
        <Sequence key={`t-${f}`} from={f} durationInFrames={35}>
          <Audio src={staticFile("shared_assets/sfx_sub_thud.wav")} volume={0.4} />
        </Sequence>
      ))}
      <Sequence from={0} durationInFrames={s2}><Scene1CashBurn /></Sequence>
      <Sequence from={s2} durationInFrames={s3 - s2}><Scene2PillarsAndBars /></Sequence>
      <Sequence from={s3} durationInFrames={1275 - s3}><IefeOutroCard takeaway="4 Pillars + LTV > 3x CAC (e.g. 3,000 / 800 = 3.75x)" /></Sequence>
      <IefeSafeCaptions cues={cues} accent={IEFE.emerald} />
      <IefeProgressBar accent={IEFE.emerald} />
    </AbsoluteFill>
  );
};
