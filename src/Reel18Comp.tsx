import React from "react";
import { AbsoluteFill, Audio, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Filter, Lightbulb, Sparkles } from "lucide-react";
import { BrandBadge, IEFE, IefeGridBg, IefeOutroCard, IefeOwlBug, IefeProgressBar, IefeSafeCaptions, jakarta, mono, secToFrame } from "./IefeChrome";
import cues from "../public/reel18/cues_reel18.json";

const Scene1Myth: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 140 } });
  const twoPop = spring({ frame: Math.max(0, frame - secToFrame(6.075)), fps, config: { damping: 14, stiffness: 140 } });
  return (
    <AbsoluteFill style={{ padding: "190px 56px 500px 56px" }}>
      <div style={{ backgroundColor: IEFE.slate, border: `2.5px solid ${IEFE.amber}`, borderRadius: 22, padding: "24px", opacity: pop }}>
        <div style={{ fontFamily: mono, fontSize: 16, fontWeight: 700, color: IEFE.amber }}>MYTH-BUSTER // CREATIVE THINKING</div>
        <div style={{ fontFamily: jakarta, fontSize: 32, fontWeight: 800, color: IEFE.chalk, marginTop: 6 }}>
          Not a Shower-Thought Miracle!
        </div>
        {frame >= secToFrame(6.075) && (
          <div style={{ marginTop: 22, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, opacity: twoPop }}>
            <div style={{ backgroundColor: IEFE.obsidian, border: `2px solid ${IEFE.cyan}`, borderRadius: 16, padding: "18px", textAlign: "center" }}>
              <Sparkles size={30} color={IEFE.cyan} />
              <div style={{ fontFamily: jakarta, fontSize: 24, fontWeight: 800, color: IEFE.chalk, marginTop: 8 }}>1. Divergent</div>
              <div style={{ fontFamily: mono, fontSize: 14, color: IEFE.grey }}>Flare Out (20+ Ideas)</div>
            </div>
            <div style={{ backgroundColor: IEFE.obsidian, border: `2px solid ${IEFE.emerald}`, borderRadius: 16, padding: "18px", textAlign: "center" }}>
              <Filter size={30} color={IEFE.emerald} />
              <div style={{ fontFamily: jakarta, fontSize: 24, fontWeight: 800, color: IEFE.chalk, marginTop: 8 }}>2. Convergent</div>
              <div style={{ fontFamily: mono, fontSize: 14, color: IEFE.grey }}>Filter 1 Winner</div>
            </div>
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};

const Scene2Divergent: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 140 } });
  const spread = interpolate(frame, [10, 45], [0.2, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ padding: "190px 56px 500px 56px" }}>
      <div style={{ backgroundColor: IEFE.slate, border: `2.5px solid ${IEFE.cyan}`, borderRadius: 22, padding: "24px", opacity: pop }}>
        <div style={{ fontFamily: mono, fontSize: 16, fontWeight: 700, color: IEFE.cyan }}>STEP 01 // DIVERGENT ENGINE</div>
        <div style={{ fontFamily: jakarta, fontSize: 32, fontWeight: 800, color: IEFE.chalk, marginTop: 4 }}>Zero-Judgment Whiteboard</div>
        <svg width={840} height={240} viewBox="0 0 840 240" style={{ marginTop: 12 }}>
          {[-120, -60, 0, 60, 120].map((dy, i) => (
            <g key={i}>
              <line x1={80} y1={120} x2={80 + 620 * spread} y2={120 + dy * spread} stroke={IEFE.cyan} strokeWidth={3} />
              <circle cx={80 + 620 * spread} cy={120 + dy * spread} r={14} fill={IEFE.amber} />
            </g>
          ))}
          <circle cx={80} cy={120} r={24} fill={IEFE.cyan} />
        </svg>
        <div style={{ fontFamily: jakarta, fontSize: 22, fontWeight: 700, color: IEFE.chalk }}>
          Throw 20 Nepal app ideas on the board—no criticism yet!
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Scene3ConvergentAndPathao: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 140 } });
  const trapOn = frame >= secToFrame(36.3 - 25.025);
  const pathaoOn = frame >= secToFrame(43.45 - 25.025);
  return (
    <AbsoluteFill style={{ padding: "190px 56px 500px 56px" }}>
      <div style={{ backgroundColor: IEFE.slate, border: `2.5px solid ${IEFE.emerald}`, borderRadius: 22, padding: "24px", opacity: pop }}>
        <div style={{ fontFamily: mono, fontSize: 16, fontWeight: 700, color: IEFE.emerald }}>STEP 02 // CONVERGENT FILTER</div>
        <div style={{ fontFamily: jakarta, fontSize: 30, fontWeight: 800, color: IEFE.chalk, marginTop: 4 }}>
          Score Cost, Tech & Demand → 1 Winner
        </div>
        {trapOn && (
          <div style={{ marginTop: 16, backgroundColor: "rgba(230,57,70,0.12)", border: `2px solid ${IEFE.red}`, borderRadius: 14, padding: "14px 16px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <span style={{ fontFamily: jakarta, fontSize: 20, fontWeight: 800, color: IEFE.chalk, maxWidth: "75%" }}>
              Trap: Divergent alone = chaos; Convergent too early = zero innovation!
            </span>
            <Img src={staticFile("shared_assets/sticker_trap.png")} style={{ width: 72, height: 72, objectFit: "contain" }} />
          </div>
        )}
        {pathaoOn && (
          <div style={{ marginTop: 16, backgroundColor: IEFE.obsidian, border: `2px solid ${IEFE.emerald}`, borderRadius: 16, padding: "16px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div>
              <div style={{ fontFamily: jakarta, fontSize: 21, fontWeight: 800, color: IEFE.chalk }}>
                Diverged: Rides, Food, Parcels → Converged: Bike Delivery
              </div>
              <div style={{ marginTop: 10 }}><BrandBadge label="Pathao" color={IEFE.emerald} /></div>
            </div>
            <Lightbulb size={32} color={IEFE.amber} />
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};

export const Reel18Comp: React.FC = () => {
  const s2 = secToFrame(10.775);
  const s3 = secToFrame(25.025);
  const s4 = secToFrame(51.7);
  return (
    <AbsoluteFill style={{ backgroundColor: IEFE.obsidian }}>
      <IefeGridBg accent={IEFE.cyan} />
      <IefeOwlBug topicTag="IEFE // IT248 2.1" archetypeTag="DIVERGENT FUNNEL #18" accent={IEFE.cyan} />
      <Audio src={staticFile("reel18/vo_reel18.mp3")} volume={1.0} />
      <Audio src={staticFile("shared_assets/bgm_synth.mp3")} volume={0.08} loop />
      {[0, s2, s3, s4].map((f) => (
        <Sequence key={`t-${f}`} from={f} durationInFrames={35}>
          <Audio src={staticFile("shared_assets/sfx_sub_thud.wav")} volume={0.4} />
        </Sequence>
      ))}
      <Sequence from={0} durationInFrames={s2}><Scene1Myth /></Sequence>
      <Sequence from={s2} durationInFrames={s3 - s2}><Scene2Divergent /></Sequence>
      <Sequence from={s3} durationInFrames={s4 - s3}><Scene3ConvergentAndPathao /></Sequence>
      <Sequence from={s4} durationInFrames={1680 - s4}><IefeOutroCard takeaway="Divergent (20+ Ideas) -> Convergent (Pick 1 Winner)" /></Sequence>
      <IefeSafeCaptions cues={cues} accent={IEFE.cyan} />
      <IefeProgressBar accent={IEFE.cyan} />
    </AbsoluteFill>
  );
};
