import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { IEFE, IefeGridBg, IefeOutroCard, IefeOwlBug, IefeProgressBar, IefeSafeCaptions, secToFrame } from "./IefeChrome";
import { HeroVisualHookStage, MetricBarsStage, PipelineFlowStage } from "./IefeStagePrimitives";
import cues from "../public/reel101/cues_reel101.json";

export const Reel101Comp: React.FC = () => {
  const s1 = 0;
  const s2 = secToFrame(7.3);
  const s3 = secToFrame(36.987);
  const sOutro = secToFrame(43.962);
  const total = 1440;

  return (
    <AbsoluteFill style={{ backgroundColor: IEFE.obsidian }}>
      <IefeGridBg accent={IEFE.violet} />
      <IefeOwlBug topicTag="IEFE // IT248 6.1" archetypeTag="TUCKMAN 5 STAGES #101" accent={IEFE.violet} />
      <Audio src={staticFile("reel101/vo_reel101.mp3")} volume={1.0} />
      <Audio src={staticFile("shared_assets/bgm_iefe.mp3")} volume={0.08} loop />

      <Sequence from={s1} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Cartoon_Pops_Random_Sequence_Reverb.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={s2} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Percussion_Snap.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={s3} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Accept_Glassy_Snap.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={sOutro} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Ting_Coins.wav")} volume={0.38} />
      </Sequence>

      <Sequence from={s1} durationInFrames={s2 - s1}>
        <HeroVisualHookStage
          badge="BRUCE TUCKMAN MODEL"
          headline="Awkward Silence -> Heated Fights -> Shipping Machine!"
          subline="Every startup team passes through 5 predictable stages."
          accent={IEFE.violet}
          heroClipart="shared_assets/clipart/gear.svg"
          secondaryClipart="shared_assets/clipart/rocket.svg"
          gifSrc="shared_assets/gifs_extra/react_20.gif"
          brands={[
            { label: "Forming", color: IEFE.cyan },
            { label: "Storming", color: IEFE.red },
            { label: "Performing", color: IEFE.emerald },
          ]}
          trapText="Most weak teams quit during Stage 2: Storming!"
          trapDelaySec={2.4}
        />
      </Sequence>

      <Sequence from={s2} durationInFrames={s3 - s2}>
        <PipelineFlowStage
          badge="TUCKMAN'S 5 STAGES IN ORDER"
          title="From Polite Excitement to Peak Velocity"
          accent={IEFE.violet}
          steps={[
            {
              label: "Forming",
              sub: "Polite excitement & unclear roles",
              clipart: "shared_assets/clipart/handshake.svg",
              color: IEFE.cyan,
              delaySec: 0.0,
            },
            {
              label: "Storming (Danger Zone)",
              sub: "Ego clashes, missed deadlines & architecture fights",
              clipart: "shared_assets/clipart/warning.svg",
              color: IEFE.red,
              delaySec: 7.1,
            },
            {
              label: "Norming",
              sub: "Shared rules, trust & sprint rituals click",
              clipart: "shared_assets/clipart/clipboard.svg",
              color: IEFE.amber,
              delaySec: 14.5,
            },
            {
              label: "Performing",
              sub: "High autonomy & peak shipping velocity",
              clipart: "shared_assets/clipart/rocket.svg",
              color: IEFE.emerald,
              delaySec: 20.3,
            },
            {
              label: "Adjourning",
              sub: "Wrapping up project or celebrating exit",
              clipart: "shared_assets/clipart/trophy.svg",
              color: IEFE.violet,
              delaySec: 24.5,
            },
          ]}
          gifSrc="shared_assets/gifs_extra/react_67.gif"
          brands={[{ label: "Bruce Tuckman (1965)", color: IEFE.violet }]}
        />
      </Sequence>

      <Sequence from={s3} durationInFrames={sOutro - s3}>
        <MetricBarsStage
          badge="EXAM HACK"
          title="Guide Your Team Past Storming!"
          accent={IEFE.violet}
          bars={[
            {
              label: "Storming Dropout Risk",
              valueLabel: "Highest",
              pct: 92,
              color: IEFE.red,
              clipart: "shared_assets/clipart/chart_decreasing.svg",
              delaySec: 0.0,
            },
            {
              label: "Performing Velocity",
              valueLabel: "Peak Output",
              pct: 98,
              color: IEFE.emerald,
              clipart: "shared_assets/clipart/chart_increasing.svg",
              delaySec: 1.5,
            },
          ]}
          formula="Forming -> Storming -> Norming -> Performing -> Adjourning"
          gifSrc="shared_assets/gifs_extra/react_72.gif"
          brands={[]}
        />
      </Sequence>

      <Sequence from={sOutro} durationInFrames={total - sOutro}>
        <IefeOutroCard takeaway="Tuckman 5 Stages: Forming -> Storming -> Norming -> Performing -> Adjourning" />
      </Sequence>
      <IefeSafeCaptions cues={cues} accent={IEFE.violet} />
      <IefeProgressBar accent={IEFE.violet} />
    </AbsoluteFill>
  );
};
