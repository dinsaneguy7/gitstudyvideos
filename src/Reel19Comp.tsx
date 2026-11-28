import React from "react";
import { AbsoluteFill, Audio, Img, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Ban, Flame, Layers, Sparkles } from "lucide-react";
import { IEFE, IefeGridBg, IefeOutroCard, IefeOwlBug, IefeProgressBar, IefeSafeCaptions, jakarta, mono, secToFrame } from "./IefeChrome";
import cues from "../public/reel19/cues_reel19.json";

const Scene1PovCrash: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 140 } });
  const osbPop = spring({ frame: Math.max(0, frame - secToFrame(5.938)), fps, config: { damping: 14, stiffness: 140 } });
  return (
    <AbsoluteFill style={{ padding: "190px 56px 500px 56px" }}>
      <div style={{ backgroundColor: IEFE.slate, border: `2.5px solid ${IEFE.red}`, borderRadius: 22, padding: "24px", opacity: pop }}>
        <div style={{ fontFamily: mono, fontSize: 16, fontWeight: 700, color: IEFE.red }}>STUDENT POV // GROUP PROJECT</div>
        <div style={{ fontFamily: jakarta, fontSize: 32, fontWeight: 800, color: IEFE.chalk, marginTop: 6 }}>
          "That's Stupid!" Kills Brainstorms
        </div>
        <div style={{ marginTop: 18, backgroundColor: "rgba(230,57,70,0.14)", border: `2px solid ${IEFE.red}`, borderRadius: 16, padding: "16px 20px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ fontFamily: jakarta, fontSize: 22, fontWeight: 800, color: IEFE.chalk }}>
            Instant criticism freezes the whole room!
          </div>
          <Img src={staticFile("shared_assets/sticker_rigid.png")} style={{ width: 82, height: 82, objectFit: "contain" }} />
        </div>
        {frame >= secToFrame(5.938) && (
          <div style={{ marginTop: 16, backgroundColor: IEFE.obsidian, border: `1.5px solid ${IEFE.amber}`, borderRadius: 14, padding: "14px 18px", opacity: osbPop }}>
            <div style={{ fontFamily: mono, fontSize: 14, color: IEFE.amber, fontWeight: 700 }}>ALEX OSBORN'S METHOD</div>
            <div style={{ fontFamily: jakarta, fontSize: 21, fontWeight: 700, color: IEFE.chalk, marginTop: 4 }}>
              Flood the room with raw solutions BEFORE judging any of them.
            </div>
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};

const RULES = [
  { num: "01", title: "Defer Judgment", sub: "Zero criticizing during ideation", sec: 17.85, color: IEFE.red, Icon: Ban },
  { num: "02", title: "Encourage Wild Ideas", sub: "Momo drones in Thamel spark real spin-offs!", sec: 25.525, color: IEFE.amber, Icon: Flame },
  { num: "03", title: "Go for Quantity", sub: "50 rough ideas beat 3 safe ones", sec: 32.737, color: IEFE.cyan, Icon: Layers },
  { num: "04", title: "Combine & Improve", sub: "Merge two okay ideas into 1 killer startup", sec: 38.125, color: IEFE.emerald, Icon: Sparkles },
];

const Scene2FourRules: React.FC = () => {
  const frame = useCurrentFrame();
  const baseSec = 17.85;
  return (
    <AbsoluteFill style={{ padding: "190px 56px 500px 56px" }}>
      <div style={{ backgroundColor: IEFE.slate, border: `2.5px solid ${IEFE.amber}`, borderRadius: 22, padding: "22px" }}>
        <div style={{ fontFamily: mono, fontSize: 16, fontWeight: 700, color: IEFE.amber }}>4 GOLDEN RULES // 5 MARKS</div>
        <div style={{ marginTop: 14, display: "flex", flexDirection: "column", gap: 12 }}>
          {RULES.map((r) => {
            const active = frame >= secToFrame(r.sec - baseSec);
            const Icon = r.Icon;
            return (
              <div
                key={r.num}
                style={{
                  backgroundColor: IEFE.obsidian,
                  border: `2px solid ${active ? r.color : IEFE.border}`,
                  borderRadius: 14,
                  padding: "14px 16px",
                  display: "flex",
                  alignItems: "center",
                  gap: 14,
                  opacity: active ? 1 : 0.3,
                }}
              >
                <Icon size={26} color={r.color} />
                <div>
                  <div style={{ fontFamily: jakarta, fontSize: 22, fontWeight: 800, color: IEFE.chalk }}>
                    {r.num}. {r.title}
                  </div>
                  <div style={{ fontFamily: jakarta, fontSize: 17, fontWeight: 600, color: IEFE.grey }}>{r.sub}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const Reel19Comp: React.FC = () => {
  const s2 = secToFrame(17.85);
  const s3 = secToFrame(44.087);
  return (
    <AbsoluteFill style={{ backgroundColor: IEFE.obsidian }}>
      <IefeGridBg accent={IEFE.amber} />
      <IefeOwlBug topicTag="IEFE // IT248 2.1" archetypeTag="4 GOLDEN RULES #19" accent={IEFE.amber} />
      <Audio src={staticFile("reel19/vo_reel19.mp3")} volume={1.0} />
      <Audio src={staticFile("shared_assets/bgm_iefe.mp3")} volume={0.08} loop />
      {[0, s2, s3].map((f) => (
        <Sequence key={`t-${f}`} from={f} durationInFrames={35}>
          <Audio src={staticFile("shared_assets/sfx_sub_thud.wav")} volume={0.4} />
        </Sequence>
      ))}
      <Sequence from={0} durationInFrames={s2}><Scene1PovCrash /></Sequence>
      <Sequence from={s2} durationInFrames={s3 - s2}><Scene2FourRules /></Sequence>
      <Sequence from={s3} durationInFrames={1440 - s3}><IefeOutroCard takeaway="Osborn's 4 Rules: Defer Judgment, Wild, Quantity, Combine" /></Sequence>
      <IefeSafeCaptions cues={cues} accent={IEFE.amber} />
      <IefeProgressBar accent={IEFE.amber} />
    </AbsoluteFill>
  );
};
