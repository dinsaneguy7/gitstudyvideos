import React from "react";
import { AbsoluteFill, Audio, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { IEFE, IefeGridBg, IefeOutroCard, IefeOwlBug, IefeProgressBar, IefeSafeCaptions, jakarta, mono, secToFrame } from "./IefeChrome";
import cues from "../public/reel32/cues_reel32.json";

const Scene1Slice: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 140 } });
  return (
    <AbsoluteFill style={{ padding: "190px 56px 500px 56px" }}>
      <div style={{ backgroundColor: IEFE.slate, border: `2.5px solid ${IEFE.cyan}`, borderRadius: 22, padding: "24px", opacity: pop }}>
        <div style={{ fontFamily: mono, fontSize: 16, fontWeight: 700, color: IEFE.cyan }}>SAM // SERVICEABLE AVAILABLE MARKET</div>
        <div style={{ fontFamily: jakarta, fontSize: 32, fontWeight: 800, color: IEFE.chalk, marginTop: 6 }}>
          Slice Away Who You Can't Reach!
        </div>
        <div style={{ marginTop: 18, backgroundColor: IEFE.obsidian, border: `1.5px solid ${IEFE.amber}`, borderRadius: 14, padding: "14px 18px", fontFamily: jakarta, fontSize: 20, fontWeight: 700, color: IEFE.chalk }}>
          Portion of TAM matching your geography, language, device & price tier.
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Scene2OceanVsLake: React.FC = () => {
  const frame = useCurrentFrame();
  const base = 15.162;
  const samOn = frame >= secToFrame(20.738 - base);
  const contrastOn = frame >= secToFrame(27.25 - base);
  return (
    <AbsoluteFill style={{ padding: "185px 52px 490px 52px" }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
        <div style={{ backgroundColor: IEFE.slate, border: `2px solid ${IEFE.grey}`, borderRadius: 18, padding: "18px" }}>
          <div style={{ fontFamily: mono, fontSize: 15, color: IEFE.grey, fontWeight: 700 }}>TAM // WHOLE OCEAN</div>
          <div style={{ fontFamily: jakarta, fontSize: 21, fontWeight: 800, color: IEFE.chalk, marginTop: 8 }}>All hostels across South Asia</div>
        </div>
        <div style={{ backgroundColor: IEFE.slate, border: `2.5px solid ${IEFE.cyan}`, borderRadius: 18, padding: "18px", opacity: samOn ? 1 : 0.3 }}>
          <div style={{ fontFamily: mono, fontSize: 15, color: IEFE.cyan, fontWeight: 700 }}>SAM // YOUR LAKE</div>
          <div style={{ fontFamily: jakarta, fontSize: 21, fontWeight: 800, color: IEFE.chalk, marginTop: 8 }}>KTM, Pokhara & Lalitpur hostels on broadband</div>
        </div>
      </div>
      {contrastOn && (
        <div style={{ marginTop: 16, backgroundColor: IEFE.obsidian, border: `2px solid ${IEFE.amber}`, borderRadius: 16, padding: "16px", fontFamily: jakarta, fontSize: 21, fontWeight: 800, color: IEFE.chalk, textAlign: "center" }}>
          TAM = Whole Ocean | SAM = Lake Your Boat Can Sail!
        </div>
      )}
    </AbsoluteFill>
  );
};

export const Reel32Comp: React.FC = () => {
  const s2 = secToFrame(15.162);
  const s3 = secToFrame(33.05);
  return (
    <AbsoluteFill style={{ backgroundColor: IEFE.obsidian }}>
      <IefeGridBg accent={IEFE.cyan} />
      <IefeOwlBug topicTag="IEFE // IT248 2.2" archetypeTag="SAM FILTER #32" accent={IEFE.cyan} />
      <Audio src={staticFile("reel32/vo_reel32.mp3")} volume={1.0} />
      <Audio src={staticFile("shared_assets/bgm_tactical.mp3")} volume={0.08} loop />
      {[0, s2, s3].map((f) => (
        <Sequence key={`t-${f}`} from={f} durationInFrames={35}>
          <Audio src={staticFile("shared_assets/sfx_sub_thud.wav")} volume={0.4} />
        </Sequence>
      ))}
      <Sequence from={0} durationInFrames={s2}><Scene1Slice /></Sequence>
      <Sequence from={s2} durationInFrames={s3 - s2}><Scene2OceanVsLake /></Sequence>
      <Sequence from={s3} durationInFrames={1110 - s3}><IefeOutroCard takeaway="SAM = Slice of TAM You Can Actually Serve" /></Sequence>
      <IefeSafeCaptions cues={cues} accent={IEFE.cyan} />
      <IefeProgressBar accent={IEFE.cyan} />
    </AbsoluteFill>
  );
};
