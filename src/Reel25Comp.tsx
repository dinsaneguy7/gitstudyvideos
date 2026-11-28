import React from "react";
import { AbsoluteFill, Audio, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { BrandBadge, IEFE, IefeGridBg, IefeOutroCard, IefeOwlBug, IefeProgressBar, IefeSafeCaptions, jakarta, mono, secToFrame } from "./IefeChrome";
import cues from "../public/reel25/cues_reel25.json";

const STAGES = [
  { n: "1. Empathize", d: "Shadow real users' daily friction", sec: 8.037, c: IEFE.amber },
  { n: "2. Define", d: "Write 1 sharp problem statement", sec: 13.438, c: IEFE.cyan },
  { n: "3. Ideate", d: "Judgment-free bold brainstorm", sec: 18.85, c: IEFE.violet },
  { n: "4. Prototype", d: "Cheap clickable Figma mockup", sec: 24.325, c: IEFE.red, brand: "Figma" },
  { n: "5. Test & Loop", d: "Watch users stumble → iterate!", sec: 30.65, c: IEFE.emerald },
];

const Scene1LadderHook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 140 } });
  return (
    <AbsoluteFill style={{ padding: "190px 56px 500px 56px" }}>
      <div style={{ backgroundColor: IEFE.slate, border: `2.5px solid ${IEFE.emerald}`, borderRadius: 22, padding: "24px", opacity: pop }}>
        <div style={{ fontFamily: mono, fontSize: 16, fontWeight: 700, color: IEFE.emerald }}>OBJECT METAPHOR // 5-RUNG LADDER</div>
        <div style={{ fontFamily: jakarta, fontSize: 32, fontWeight: 800, color: IEFE.chalk, marginTop: 6 }}>
          5 Stages With a Built-In Loop!
        </div>
        <div style={{ marginTop: 18, backgroundColor: IEFE.obsidian, border: `1.5px solid ${IEFE.amber}`, borderRadius: 16, padding: "18px", fontFamily: jakarta, fontSize: 22, fontWeight: 700, color: IEFE.chalk }}>
          You can jump back down any rung when users teach you something new.
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Scene2FiveStages: React.FC = () => {
  const frame = useCurrentFrame();
  const base = 8.037;
  return (
    <AbsoluteFill style={{ padding: "180px 52px 490px 52px" }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {STAGES.map((s) => {
          const on = frame >= secToFrame(s.sec - base);
          return (
            <div key={s.n} style={{ backgroundColor: IEFE.slate, border: `2px solid ${on ? s.c : IEFE.border}`, borderRadius: 14, padding: "12px 16px", display: "flex", alignItems: "center", justifyContent: "space-between", opacity: on ? 1 : 0.28 }}>
              <div>
                <div style={{ fontFamily: jakarta, fontSize: 22, fontWeight: 800, color: s.c }}>{s.n}</div>
                <div style={{ fontFamily: jakarta, fontSize: 18, fontWeight: 600, color: IEFE.chalk }}>{s.d}</div>
              </div>
              {s.brand && on ? <BrandBadge label={s.brand} color={s.c} /> : null}
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

export const Reel25Comp: React.FC = () => {
  const s2 = secToFrame(8.037);
  const s3 = secToFrame(44.625);
  return (
    <AbsoluteFill style={{ backgroundColor: IEFE.obsidian }}>
      <IefeGridBg accent={IEFE.emerald} />
      <IefeOwlBug topicTag="IEFE // IT248 2.1" archetypeTag="5-STAGE LADDER #25" accent={IEFE.emerald} />
      <Audio src={staticFile("reel25/vo_reel25.mp3")} volume={1.0} />
      <Audio src={staticFile("shared_assets/bgm_arena.mp3")} volume={0.08} loop />
      {[0, s2, s3].map((f) => (
        <Sequence key={`t-${f}`} from={f} durationInFrames={35}>
          <Audio src={staticFile("shared_assets/sfx_sub_thud.wav")} volume={0.4} />
        </Sequence>
      ))}
      <Sequence from={0} durationInFrames={s2}><Scene1LadderHook /></Sequence>
      <Sequence from={s2} durationInFrames={s3 - s2}><Scene2FiveStages /></Sequence>
      <Sequence from={s3} durationInFrames={1470 - s3}><IefeOutroCard takeaway="Always Draw the Feedback Loop Arrow in Design Thinking!" /></Sequence>
      <IefeSafeCaptions cues={cues} accent={IEFE.emerald} />
      <IefeProgressBar accent={IEFE.emerald} />
    </AbsoluteFill>
  );
};
