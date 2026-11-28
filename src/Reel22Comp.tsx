import React from "react";
import { AbsoluteFill, Audio, Img, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { RefreshCw, ShieldAlert, Zap } from "lucide-react";
import { BrandBadge, IEFE, IefeGridBg, IefeOutroCard, IefeOwlBug, IefeProgressBar, IefeSafeCaptions, jakarta, mono, secToFrame } from "./IefeChrome";
import cues from "../public/reel22/cues_reel22.json";

const Scene1InvertHook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 140 } });
  return (
    <AbsoluteFill style={{ padding: "190px 56px 500px 56px" }}>
      <div style={{ backgroundColor: IEFE.slate, border: `2.5px solid ${IEFE.red}`, borderRadius: 22, padding: "24px", opacity: pop }}>
        <div style={{ fontFamily: mono, fontSize: 16, fontWeight: 700, color: IEFE.red }}>REVERSE THINKING // FLIP THE PROBLEM</div>
        <div style={{ fontFamily: jakarta, fontSize: 32, fontWeight: 800, color: IEFE.chalk, marginTop: 6 }}>
          How to Make a Product Totally Terrible?
        </div>
        <div style={{ marginTop: 18, backgroundColor: IEFE.obsidian, border: `2px solid ${IEFE.amber}`, borderRadius: 16, padding: "16px 20px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <RefreshCw size={32} color={IEFE.amber} />
            <span style={{ fontFamily: jakarta, fontSize: 22, fontWeight: 800, color: IEFE.chalk }}>Flip upside down → expose hidden flaws</span>
          </div>
          <Img src={staticFile("shared_assets/sticker_think.png")} style={{ width: 78, height: 78, objectFit: "contain" }} />
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Scene2DarazFlip: React.FC = () => {
  const frame = useCurrentFrame();
  const flawsOn = frame >= secToFrame(19.137 - 12.1);
  const fixOn = frame >= secToFrame(26.3 - 12.1);
  return (
    <AbsoluteFill style={{ padding: "185px 56px 500px 56px" }}>
      <div style={{ backgroundColor: IEFE.slate, border: `2.5px solid ${IEFE.amber}`, borderRadius: 22, padding: "22px" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ fontFamily: mono, fontSize: 15, fontWeight: 700, color: IEFE.amber }}>NEPAL E-COM // RAGE-QUIT AUDIT</div>
          <BrandBadge label="Daraz" color={IEFE.amber} />
        </div>
        <div style={{ marginTop: 14, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          <div style={{ backgroundColor: "rgba(230,57,70,0.12)", border: `2px solid ${IEFE.red}`, borderRadius: 16, padding: "14px", opacity: flawsOn ? 1 : 0.35 }}>
            <div style={{ fontFamily: mono, fontSize: 14, color: IEFE.red, fontWeight: 700 }}>WORST FLAWS</div>
            <div style={{ fontFamily: jakarta, fontSize: 19, fontWeight: 700, color: IEFE.chalk, marginTop: 8, lineHeight: 1.4 }}>
              • 10-field signup form<br />• Hidden delivery fee<br />• Crashes on slow 3G
            </div>
          </div>
          <div style={{ backgroundColor: `${IEFE.emerald}14`, border: `2px solid ${IEFE.emerald}`, borderRadius: 16, padding: "14px", opacity: fixOn ? 1 : 0.3 }}>
            <div style={{ fontFamily: mono, fontSize: 14, color: IEFE.emerald, fontWeight: 700 }}>INVERTED FIXES</div>
            <div style={{ fontFamily: jakarta, fontSize: 19, fontWeight: 700, color: IEFE.chalk, marginTop: 8, lineHeight: 1.4 }}>
              • 1-tap OTP login<br />• Upfront shipping<br />• Lightweight mobile UI
            </div>
          </div>
        </div>
        {frame >= secToFrame(33.925 - 12.1) && (
          <div style={{ marginTop: 14, backgroundColor: IEFE.obsidian, border: `1.5px solid ${IEFE.cyan}`, borderRadius: 12, padding: "12px 16px", fontFamily: jakarta, fontSize: 20, fontWeight: 800, color: IEFE.chalk }}>
            3-Step Loop: Invert Problem → List Flaws → Flip to Features
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};

export const Reel22Comp: React.FC = () => {
  const s2 = secToFrame(12.1);
  const s3 = secToFrame(41.188);
  return (
    <AbsoluteFill style={{ backgroundColor: IEFE.obsidian }}>
      <IefeGridBg accent={IEFE.red} />
      <IefeOwlBug topicTag="IEFE // IT248 2.1" archetypeTag="REVERSE DUEL #22" accent={IEFE.red} />
      <Audio src={staticFile("reel22/vo_reel22.mp3")} volume={1.0} />
      <Audio src={staticFile("shared_assets/bgm_tactical.mp3")} volume={0.08} loop />
      {[0, s2, s3].map((f) => (
        <Sequence key={`t-${f}`} from={f} durationInFrames={35}>
          <Audio src={staticFile("shared_assets/sfx_sub_thud.wav")} volume={0.4} />
        </Sequence>
      ))}
      <Sequence from={0} durationInFrames={s2}><Scene1InvertHook /></Sequence>
      <Sequence from={s2} durationInFrames={s3 - s2}><Scene2DarazFlip /></Sequence>
      <Sequence from={s3} durationInFrames={1365 - s3}><IefeOutroCard takeaway="Invert Problem -> List Worst Flaws -> Flip Into Features" /></Sequence>
      <IefeSafeCaptions cues={cues} accent={IEFE.red} />
      <IefeProgressBar accent={IEFE.red} />
    </AbsoluteFill>
  );
};
