import React from "react";
import { AbsoluteFill, Audio, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { BrandBadge, IEFE, IefeGridBg, IefeOutroCard, IefeOwlBug, IefeProgressBar, IefeSafeCaptions, jakarta, mono, secToFrame } from "./IefeChrome";
import cues from "../public/reel21/cues_reel21.json";

const Scene1Contrast: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 140 } });
  return (
    <AbsoluteFill style={{ padding: "190px 56px 500px 56px" }}>
      <div style={{ backgroundColor: IEFE.slate, border: `2.5px solid ${IEFE.cyan}`, borderRadius: 22, padding: "24px", opacity: pop }}>
        <div style={{ fontFamily: mono, fontSize: 16, fontWeight: 700, color: IEFE.cyan }}>TONY BUZAN // RADIAL MIND MAP</div>
        <div style={{ fontFamily: jakarta, fontSize: 32, fontWeight: 800, color: IEFE.chalk, marginTop: 6 }}>
          Bullet Lists Trap You. Maps Explode!
        </div>
        <div style={{ marginTop: 20, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          <div style={{ backgroundColor: "rgba(230,57,70,0.12)", border: `2px solid ${IEFE.red}`, borderRadius: 16, padding: "18px" }}>
            <div style={{ fontFamily: mono, fontSize: 14, color: IEFE.red, fontWeight: 700 }}>LINEAR LIST</div>
            <div style={{ fontFamily: jakarta, fontSize: 20, fontWeight: 700, color: IEFE.chalk, marginTop: 6 }}>1 narrow tunnel</div>
          </div>
          <div style={{ backgroundColor: `${IEFE.emerald}14`, border: `2px solid ${IEFE.emerald}`, borderRadius: 16, padding: "18px" }}>
            <div style={{ fontFamily: mono, fontSize: 14, color: IEFE.emerald, fontWeight: 700 }}>MIND MAP</div>
            <div style={{ fontFamily: jakarta, fontSize: 20, fontWeight: 700, color: IEFE.chalk, marginTop: 6 }}>10 radial startup niches</div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Scene2RadialMap: React.FC = () => {
  const frame = useCurrentFrame();
  const b1 = frame >= secToFrame(14.975 - 12.438);
  const b2 = frame >= secToFrame(20.613 - 12.438);
  const b3 = frame >= secToFrame(25.475 - 12.438);
  return (
    <AbsoluteFill style={{ padding: "185px 56px 500px 56px" }}>
      <div style={{ backgroundColor: IEFE.slate, border: `2.5px solid ${IEFE.amber}`, borderRadius: 22, padding: "22px" }}>
        <div style={{ textAlign: "center", fontFamily: mono, fontSize: 16, fontWeight: 700, color: IEFE.amber }}>CENTER HUB: "HOSTEL FOOD"</div>
        <div style={{ marginTop: 14, display: "flex", flexDirection: "column", gap: 12 }}>
          <div style={{ backgroundColor: IEFE.obsidian, border: `2px solid ${b1 ? IEFE.red : IEFE.border}`, borderRadius: 14, padding: "14px 16px", opacity: b1 ? 1 : 0.3 }}>
            <div style={{ fontFamily: mono, fontSize: 14, color: IEFE.red, fontWeight: 700 }}>BRANCH 1 // PAIN POINTS</div>
            <div style={{ fontFamily: jakarta, fontSize: 21, fontWeight: 800, color: IEFE.chalk }}>Late hunger, soggy boxes, cash mess</div>
          </div>
          <div style={{ backgroundColor: IEFE.obsidian, border: `2px solid ${b2 ? IEFE.cyan : IEFE.border}`, borderRadius: 14, padding: "14px 16px", opacity: b2 ? 1 : 0.3 }}>
            <div style={{ fontFamily: mono, fontSize: 14, color: IEFE.cyan, fontWeight: 700 }}>BRANCH 2 // TECH STACK</div>
            <div style={{ marginTop: 8, display: "flex", gap: 8, flexWrap: "wrap" }}>
              <BrandBadge label="Figma UI" color={IEFE.red} />
              <BrandBadge label="Google Maps" color={IEFE.cyan} />
              <BrandBadge label="Khalti Split" color={IEFE.violet} />
            </div>
          </div>
          <div style={{ backgroundColor: IEFE.obsidian, border: `2px solid ${b3 ? IEFE.emerald : IEFE.border}`, borderRadius: 14, padding: "14px 16px", opacity: b3 ? 1 : 0.3 }}>
            <div style={{ fontFamily: mono, fontSize: 14, color: IEFE.emerald, fontWeight: 700 }}>BRANCH 3 // REVENUE</div>
            <div style={{ fontFamily: jakarta, fontSize: 21, fontWeight: 800, color: IEFE.chalk }}>Weekly mess plans & group discounts</div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const Reel21Comp: React.FC = () => {
  const s2 = secToFrame(12.438);
  const s3 = secToFrame(39.538);
  return (
    <AbsoluteFill style={{ backgroundColor: IEFE.obsidian }}>
      <IefeGridBg accent={IEFE.cyan} />
      <IefeOwlBug topicTag="IEFE // IT248 2.1" archetypeTag="RADIAL MIND MAP #21" accent={IEFE.cyan} />
      <Audio src={staticFile("reel21/vo_reel21.mp3")} volume={1.0} />
      <Audio src={staticFile("shared_assets/bgm_synth.mp3")} volume={0.08} loop />
      {[0, s2, s3].map((f) => (
        <Sequence key={`t-${f}`} from={f} durationInFrames={35}>
          <Audio src={staticFile("shared_assets/sfx_sub_thud.wav")} volume={0.4} />
        </Sequence>
      ))}
      <Sequence from={0} durationInFrames={s2}><Scene1Contrast /></Sequence>
      <Sequence from={s2} durationInFrames={s3 - s2}><Scene2RadialMap /></Sequence>
      <Sequence from={s3} durationInFrames={1290 - s3}><IefeOutroCard takeaway="Draw a 3-Branch Radial Mind Map for 5/5 Marks" /></Sequence>
      <IefeSafeCaptions cues={cues} accent={IEFE.cyan} />
      <IefeProgressBar accent={IEFE.cyan} />
    </AbsoluteFill>
  );
};
