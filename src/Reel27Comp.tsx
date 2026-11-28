import React from "react";
import { AbsoluteFill, Audio, Img, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { CheckCircle2, Rocket, ShieldCheck, Target } from "lucide-react";
import { IEFE, IefeGridBg, IefeOutroCard, IefeOwlBug, IefeProgressBar, IefeSafeCaptions, jakarta, mono, secToFrame } from "./IefeChrome";
import cues from "../public/reel27/cues_reel27.json";

const PURPOSES = [
  { t: "1. Reduces Failure Risk", d: "Validates real demand before burning cash", sec: 7.025, c: IEFE.emerald, Icon: ShieldCheck },
  { t: "2. Sharpens Value Prop", d: "Sell exact pain relief, not vague features", sec: 16.512, c: IEFE.cyan, Icon: Target },
  { t: "3. Guides MVP Scope", d: "Build only 3 core features, skip bloat", sec: 22.637, c: IEFE.amber, Icon: Rocket },
  { t: "4. Attracts Investors", d: "Angels fund proven traction, not guesswork", sec: 29.175, c: IEFE.violet, Icon: CheckCircle2 },
];

const Scene1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 140 } });
  return (
    <AbsoluteFill style={{ padding: "190px 56px 500px 56px" }}>
      <div style={{ backgroundColor: IEFE.slate, border: `2.5px solid ${IEFE.amber}`, borderRadius: 22, padding: "24px", opacity: pop }}>
        <div style={{ fontFamily: mono, fontSize: 16, fontWeight: 700, color: IEFE.amber }}>MARKET NEEDS ID // 2 OF 5</div>
        <div style={{ fontFamily: jakarta, fontSize: 32, fontWeight: 800, color: IEFE.chalk, marginTop: 6 }}>
          2 Weeks of Research Saves 6 Months of Code
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Scene2Purposes: React.FC = () => {
  const frame = useCurrentFrame();
  const base = 7.025;
  const contrastOn = frame >= secToFrame(34.525 - base);
  return (
    <AbsoluteFill style={{ padding: "178px 52px 490px 52px" }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {PURPOSES.map((p) => {
          const on = frame >= secToFrame(p.sec - base);
          const Icon = p.Icon;
          return (
            <div key={p.t} style={{ backgroundColor: IEFE.slate, border: `2px solid ${on ? p.c : IEFE.border}`, borderRadius: 14, padding: "12px 16px", display: "flex", alignItems: "center", gap: 12, opacity: on ? 1 : 0.28 }}>
              <Icon size={26} color={p.c} />
              <div>
                <div style={{ fontFamily: jakarta, fontSize: 21, fontWeight: 800, color: IEFE.chalk }}>{p.t}</div>
                <div style={{ fontFamily: jakarta, fontSize: 17, color: IEFE.grey }}>{p.d}</div>
              </div>
            </div>
          );
        })}
      </div>
      {contrastOn && (
        <div style={{ marginTop: 12, backgroundColor: IEFE.obsidian, border: `2px solid ${IEFE.emerald}`, borderRadius: 14, padding: "12px 16px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span style={{ fontFamily: jakarta, fontSize: 19, fontWeight: 800, color: IEFE.chalk }}>Guessing = Ghost Town | Validating = Day-1 Revenue</span>
          <Img src={staticFile("shared_assets/sticker_boss.png")} style={{ width: 64, height: 64, objectFit: "contain" }} />
        </div>
      )}
    </AbsoluteFill>
  );
};

export const Reel27Comp: React.FC = () => {
  const s2 = secToFrame(7.025);
  const s3 = secToFrame(41.362);
  return (
    <AbsoluteFill style={{ backgroundColor: IEFE.obsidian }}>
      <IefeGridBg accent={IEFE.amber} />
      <IefeOwlBug topicTag="IEFE // IT248 2.2" archetypeTag="4 PURPOSES #27" accent={IEFE.amber} />
      <Audio src={staticFile("reel27/vo_reel27.mp3")} volume={1.0} />
      <Audio src={staticFile("shared_assets/bgm_synth.mp3")} volume={0.08} loop />
      {[0, s2, s3].map((f) => (
        <Sequence key={`t-${f}`} from={f} durationInFrames={35}>
          <Audio src={staticFile("shared_assets/sfx_sub_thud.wav")} volume={0.4} />
        </Sequence>
      ))}
      <Sequence from={0} durationInFrames={s2}><Scene1Hook /></Sequence>
      <Sequence from={s2} durationInFrames={s3 - s2}><Scene2Purposes /></Sequence>
      <Sequence from={s3} durationInFrames={1365 - s3}><IefeOutroCard takeaway="4 Purposes: Risk, Value Prop, MVP Scope, Investors" /></Sequence>
      <IefeSafeCaptions cues={cues} accent={IEFE.amber} />
      <IefeProgressBar accent={IEFE.amber} />
    </AbsoluteFill>
  );
};
