import React from "react";
import { AbsoluteFill, Audio, Img, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { BrandBadge, IEFE, IefeGridBg, IefeOutroCard, IefeOwlBug, IefeProgressBar, IefeSafeCaptions, jakarta, mono, secToFrame } from "./IefeChrome";
import cues from "../public/reel26/cues_reel26.json";

const Scene1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 140 } });
  return (
    <AbsoluteFill style={{ padding: "190px 56px 500px 56px" }}>
      <div style={{ backgroundColor: IEFE.slate, border: `2.5px solid ${IEFE.amber}`, borderRadius: 22, padding: "24px", opacity: pop }}>
        <div style={{ fontFamily: mono, fontSize: 16, fontWeight: 700, color: IEFE.amber }}>MARKET NEEDS ID // 1 OF 5</div>
        <div style={{ fontFamily: jakarta, fontSize: 32, fontWeight: 800, color: IEFE.chalk, marginTop: 6 }}>
          Vitamin vs. Painkiller Startup
        </div>
        <div style={{ marginTop: 18, backgroundColor: IEFE.obsidian, border: `1.5px solid ${IEFE.cyan}`, borderRadius: 16, padding: "16px 20px", fontFamily: jakarta, fontSize: 21, fontWeight: 700, color: IEFE.chalk }}>
          Market Need = Measurable gap between what users endure and what they wish existed.
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Scene2Duel: React.FC = () => {
  const frame = useCurrentFrame();
  const base = 21.775;
  const painOn = frame >= secToFrame(27.587 - base);
  return (
    <AbsoluteFill style={{ padding: "185px 52px 490px 52px" }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
        <div style={{ backgroundColor: "rgba(230,57,70,0.12)", border: `2px solid ${IEFE.red}`, borderRadius: 18, padding: "18px" }}>
          <div style={{ fontFamily: mono, fontSize: 15, color: IEFE.red, fontWeight: 700 }}>VITAMIN</div>
          <div style={{ fontFamily: jakarta, fontSize: 22, fontWeight: 800, color: IEFE.chalk, marginTop: 8 }}>Nice to have</div>
          <div style={{ fontFamily: jakarta, fontSize: 18, color: IEFE.grey, marginTop: 6 }}>Another quotes app</div>
        </div>
        <div style={{ backgroundColor: `${IEFE.emerald}14`, border: `2.5px solid ${IEFE.emerald}`, borderRadius: 18, padding: "18px", opacity: painOn ? 1 : 0.35 }}>
          <div style={{ fontFamily: mono, fontSize: 15, color: IEFE.emerald, fontWeight: 700 }}>PAINKILLER</div>
          <div style={{ fontFamily: jakarta, fontSize: 22, fontWeight: 800, color: IEFE.chalk, marginTop: 8 }}>Urgent relief</div>
          <div style={{ marginTop: 10, display: "flex", flexDirection: "column", gap: 8 }}>
            <BrandBadge label="Foodmandu" color={IEFE.red} />
            <BrandBadge label="Pathao" color={IEFE.emerald} />
          </div>
        </div>
      </div>
      {frame >= secToFrame(37.5 - base) && (
        <div style={{ marginTop: 16, backgroundColor: IEFE.slate, border: `2px solid ${IEFE.amber}`, borderRadius: 16, padding: "14px 18px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span style={{ fontFamily: jakarta, fontSize: 20, fontWeight: 800, color: IEFE.chalk }}>Define Market Need → Prove with Painkiller Test!</span>
          <Img src={staticFile("shared_assets/sticker_win.png")} style={{ width: 72, height: 72, objectFit: "contain" }} />
        </div>
      )}
    </AbsoluteFill>
  );
};

export const Reel26Comp: React.FC = () => {
  const s2 = secToFrame(21.775);
  const s3 = secToFrame(44.5);
  return (
    <AbsoluteFill style={{ backgroundColor: IEFE.obsidian }}>
      <IefeGridBg accent={IEFE.emerald} />
      <IefeOwlBug topicTag="IEFE // IT248 2.2" archetypeTag="VITAMIN VS PAINKILLER #26" accent={IEFE.emerald} />
      <Audio src={staticFile("reel26/vo_reel26.mp3")} volume={1.0} />
      <Audio src={staticFile("shared_assets/bgm_iefe.mp3")} volume={0.08} loop />
      {[0, s2, s3].map((f) => (
        <Sequence key={`t-${f}`} from={f} durationInFrames={35}>
          <Audio src={staticFile("shared_assets/sfx_sub_thud.wav")} volume={0.4} />
        </Sequence>
      ))}
      <Sequence from={0} durationInFrames={s2}><Scene1Hook /></Sequence>
      <Sequence from={s2} durationInFrames={s3 - s2}><Scene2Duel /></Sequence>
      <Sequence from={s3} durationInFrames={1455 - s3}><IefeOutroCard takeaway="Build Painkillers (Pathao, Foodmandu), Not Vitamins" /></Sequence>
      <IefeSafeCaptions cues={cues} accent={IEFE.emerald} />
      <IefeProgressBar accent={IEFE.emerald} />
    </AbsoluteFill>
  );
};
