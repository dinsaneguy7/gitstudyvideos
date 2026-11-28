import React from "react";
import { AbsoluteFill, Audio, Img, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { IEFE, IefeGridBg, IefeOutroCard, IefeOwlBug, IefeProgressBar, IefeSafeCaptions, jakarta, mono, secToFrame } from "./IefeChrome";
import cues from "../public/reel31/cues_reel31.json";

const Scene1LazyMath: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 140 } });
  return (
    <AbsoluteFill style={{ padding: "190px 56px 500px 56px" }}>
      <div style={{ backgroundColor: IEFE.slate, border: `2.5px solid ${IEFE.red}`, borderRadius: 22, padding: "24px", opacity: pop }}>
        <div style={{ fontFamily: mono, fontSize: 16, fontWeight: 700, color: IEFE.red }}>INVESTOR TRAP // LAZY 1% MATH</div>
        <div style={{ fontFamily: jakarta, fontSize: 32, fontWeight: 800, color: IEFE.chalk, marginTop: 6 }}>
          "3 Crore Nepalis × 1% = Rich!"
        </div>
        <div style={{ marginTop: 18, backgroundColor: "rgba(230,57,70,0.14)", border: `2px solid ${IEFE.red}`, borderRadius: 16, padding: "14px 18px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span style={{ fontFamily: jakarta, fontSize: 22, fontWeight: 800, color: IEFE.chalk }}>Investors close their laptops!</span>
          <Img src={staticFile("shared_assets/sticker_shock.png")} style={{ width: 78, height: 78, objectFit: "contain" }} />
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Scene2TamFormula: React.FC = () => {
  const frame = useCurrentFrame();
  const base = 13.95;
  const formOn = frame >= secToFrame(22.325 - base);
  const exOn = frame >= secToFrame(27.1 - base);
  return (
    <AbsoluteFill style={{ padding: "185px 52px 490px 52px" }}>
      <div style={{ backgroundColor: IEFE.slate, border: `2.5px solid ${IEFE.amber}`, borderRadius: 22, padding: "22px" }}>
        <div style={{ fontFamily: mono, fontSize: 16, fontWeight: 700, color: IEFE.amber }}>TAM // TOTAL ADDRESSABLE MARKET</div>
        <div style={{ fontFamily: jakarta, fontSize: 24, fontWeight: 800, color: IEFE.chalk, marginTop: 8 }}>
          100% Market Revenue Opportunity (0 Competition Ceiling)
        </div>
        {formOn && (
          <div style={{ marginTop: 16, backgroundColor: IEFE.obsidian, border: `2px solid ${IEFE.cyan}`, borderRadius: 14, padding: "16px", fontFamily: mono, fontSize: 20, fontWeight: 700, color: IEFE.cyan, textAlign: "center" }}>
            TAM = Target Customers × ARPU
          </div>
        )}
        {exOn && (
          <div style={{ marginTop: 14, backgroundColor: IEFE.obsidian, border: `1.5px solid ${IEFE.emerald}`, borderRadius: 14, padding: "14px 18px", fontFamily: jakarta, fontSize: 20, fontWeight: 700, color: IEFE.chalk }}>
            Nepal Example: Every smartphone user × annual wallet fees = Ceiling (NOT Year-1 sales!).
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};

export const Reel31Comp: React.FC = () => {
  const s2 = secToFrame(13.95);
  const s3 = secToFrame(38.7);
  return (
    <AbsoluteFill style={{ backgroundColor: IEFE.obsidian }}>
      <IefeGridBg accent={IEFE.amber} />
      <IefeOwlBug topicTag="IEFE // IT248 2.2" archetypeTag="MARKET SIZING TAM #31" accent={IEFE.amber} />
      <Audio src={staticFile("reel31/vo_reel31.mp3")} volume={1.0} />
      <Audio src={staticFile("shared_assets/bgm_synth.mp3")} volume={0.08} loop />
      {[0, s2, s3].map((f) => (
        <Sequence key={`t-${f}`} from={f} durationInFrames={35}>
          <Audio src={staticFile("shared_assets/sfx_sub_thud.wav")} volume={0.4} />
        </Sequence>
      ))}
      <Sequence from={0} durationInFrames={s2}><Scene1LazyMath /></Sequence>
      <Sequence from={s2} durationInFrames={s3 - s2}><Scene2TamFormula /></Sequence>
      <Sequence from={s3} durationInFrames={1275 - s3}><IefeOutroCard takeaway="TAM = Total Customers x ARPU (Ceiling, Not Year-1)" /></Sequence>
      <IefeSafeCaptions cues={cues} accent={IEFE.amber} />
      <IefeProgressBar accent={IEFE.amber} />
    </AbsoluteFill>
  );
};
