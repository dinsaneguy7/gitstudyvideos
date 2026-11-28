import React from "react";
import { AbsoluteFill, Audio, Img, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { IEFE, IefeGridBg, IefeOutroCard, IefeOwlBug, IefeProgressBar, IefeSafeCaptions, jakarta, mono, secToFrame } from "./IefeChrome";
import cues from "../public/reel30/cues_reel30.json";

const Scene1PoliteLies: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 140 } });
  return (
    <AbsoluteFill style={{ padding: "190px 56px 500px 56px" }}>
      <div style={{ backgroundColor: IEFE.slate, border: `2.5px solid ${IEFE.red}`, borderRadius: 22, padding: "24px", opacity: pop }}>
        <div style={{ fontFamily: mono, fontSize: 16, fontWeight: 700, color: IEFE.red }}>FORENSIC AUDIT // THE MOM TEST</div>
        <div style={{ fontFamily: jakarta, fontSize: 32, fontWeight: 800, color: IEFE.chalk, marginTop: 6 }}>
          "Yes, I'd Buy It!" → Launch Day Ghosting
        </div>
        <div style={{ marginTop: 18, backgroundColor: "rgba(230,57,70,0.14)", border: `2px solid ${IEFE.red}`, borderRadius: 16, padding: "16px 20px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span style={{ fontFamily: jakarta, fontSize: 22, fontWeight: 800, color: IEFE.chalk }}>Polite lies kill startups!</span>
          <Img src={staticFile("shared_assets/sticker_trap.png")} style={{ width: 78, height: 78, objectFit: "contain" }} />
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Scene2MomTest: React.FC = () => {
  const frame = useCurrentFrame();
  const base = 12.812;
  const pastOn = frame >= secToFrame(17.113 - base);
  const ratioOn = frame >= secToFrame(23.988 - base);
  return (
    <AbsoluteFill style={{ padding: "180px 52px 490px 52px" }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <div style={{ backgroundColor: "rgba(230,57,70,0.12)", border: `2px solid ${IEFE.red}`, borderRadius: 16, padding: "14px 18px" }}>
          <div style={{ fontFamily: mono, fontSize: 14, color: IEFE.red, fontWeight: 700 }}>NEVER ASK</div>
          <div style={{ fontFamily: jakarta, fontSize: 21, fontWeight: 800, color: IEFE.chalk }}>"Would you use this?" → Fake praise</div>
        </div>
        {pastOn && (
          <div style={{ backgroundColor: `${IEFE.emerald}14`, border: `2px solid ${IEFE.emerald}`, borderRadius: 16, padding: "14px 18px" }}>
            <div style={{ fontFamily: mono, fontSize: 14, color: IEFE.emerald, fontWeight: 700 }}>ASK PAST BEHAVIOR</div>
            <div style={{ fontFamily: jakarta, fontSize: 21, fontWeight: 800, color: IEFE.chalk }}>"Walk me through the last time it broke—how much did you lose?"</div>
          </div>
        )}
        {ratioOn && (
          <div style={{ backgroundColor: IEFE.obsidian, border: `2px solid ${IEFE.amber}`, borderRadius: 16, padding: "14px 18px", fontFamily: mono, fontSize: 20, fontWeight: 700, color: IEFE.amber, textAlign: "center" }}>
            LISTEN 80% // TALK 20%
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};

export const Reel30Comp: React.FC = () => {
  const s2 = secToFrame(12.812);
  const s3 = secToFrame(35.075);
  return (
    <AbsoluteFill style={{ backgroundColor: IEFE.obsidian }}>
      <IefeGridBg accent={IEFE.red} />
      <IefeOwlBug topicTag="IEFE // IT248 2.2" archetypeTag="MOM TEST AUDIT #30" accent={IEFE.red} />
      <Audio src={staticFile("reel30/vo_reel30.mp3")} volume={1.0} />
      <Audio src={staticFile("shared_assets/bgm_iefe.mp3")} volume={0.08} loop />
      {[0, s2, s3].map((f) => (
        <Sequence key={`t-${f}`} from={f} durationInFrames={35}>
          <Audio src={staticFile("shared_assets/sfx_sub_thud.wav")} volume={0.4} />
        </Sequence>
      ))}
      <Sequence from={0} durationInFrames={s2}><Scene1PoliteLies /></Sequence>
      <Sequence from={s2} durationInFrames={s3 - s2}><Scene2MomTest /></Sequence>
      <Sequence from={s3} durationInFrames={1170 - s3}><IefeOutroCard takeaway="Ask Past Behavior (80% Listen), Never Hypotheticals" /></Sequence>
      <IefeSafeCaptions cues={cues} accent={IEFE.red} />
      <IefeProgressBar accent={IEFE.red} />
    </AbsoluteFill>
  );
};
