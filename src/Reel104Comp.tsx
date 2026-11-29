import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { IEFE, IefeGridBg, IefeOutroCard, IefeOwlBug, IefeProgressBar, IefeSafeCaptions, secToFrame } from "./IefeChrome";
import { HeroVisualHookStage, PipelineFlowStage, SplitArenaStage } from "./IefeStagePrimitives";
import cues from "../public/reel104/cues_reel104.json";

export const Reel104Comp: React.FC = () => {
  const s1 = 0;
  const s2 = secToFrame(9.363);
  const s3 = secToFrame(16.238);
  const sOutro = secToFrame(35.663);
  const total = 1200;

  return (
    <AbsoluteFill style={{ backgroundColor: IEFE.obsidian }}>
      <IefeGridBg accent={IEFE.cyan} />
      <IefeOwlBug topicTag="IEFE // IT248 6.2" archetypeTag="MOTIVATION THEORY #104" accent={IEFE.cyan} />
      <Audio src={staticFile("reel104/vo_reel104.mp3")} volume={1.0} />
      <Audio src={staticFile("shared_assets/bgm_synth.mp3")} volume={0.08} loop />

      <Sequence from={s1} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Deny_Low_Fat_Dark.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={s2} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Accept_Glassy_Snap.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={s3} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Pop_High_Short.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={sOutro} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Ting_Coins.wav")} volume={0.38} />
      </Sequence>

      <Sequence from={s1} durationInFrames={s2 - s1}>
        <HeroVisualHookStage
          badge="MASLOW & HERZBERG"
          headline="Free Friday Pizza + Half Pay = Still Quitting!"
          subline="Why perks fail when Hygiene & Motivators are broken."
          accent={IEFE.cyan}
          heroClipart="shared_assets/clipart/money_with_wings.svg"
          secondaryClipart="shared_assets/clipart/chart_decreasing.svg"
          gifSrc="shared_assets/gifs_extra/react_65.gif"
          brands={[
            { label: "Maslow", color: IEFE.cyan },
            { label: "Herzberg", color: IEFE.amber },
          ]}
          trapText="Pizza parties cannot fix unfair pay!"
          trapDelaySec={2.8}
        />
      </Sequence>

      <Sequence from={s2} durationInFrames={s3 - s2}>
        <PipelineFlowStage
          badge="MASLOW'S HIERARCHY"
          title="Climb From Basic Pay to Self-Actualization"
          accent={IEFE.cyan}
          steps={[
            {
              label: "Basic Pay & Job Security",
              sub: "Physiological & safety foundation",
              clipart: "shared_assets/clipart/coin.svg",
              color: IEFE.amber,
              delaySec: 0.0,
            },
            {
              label: "Belonging & Esteem",
              sub: "Team culture, respect & recognition",
              clipart: "shared_assets/clipart/handshake.svg",
              color: IEFE.cyan,
              delaySec: 2.0,
            },
            {
              label: "Self-Actualization",
              sub: "Peak engineering impact & creative growth",
              clipart: "shared_assets/clipart/rocket.svg",
              color: IEFE.emerald,
              delaySec: 4.0,
            },
          ]}
          gifSrc="shared_assets/gifs_extra/react_02.gif"
          brands={[]}
        />
      </Sequence>

      <Sequence from={s3} durationInFrames={sOutro - s3}>
        <SplitArenaStage
          badge="HERZBERG'S TWO-FACTOR THEORY"
          title="Hygiene Factors vs. True Motivators"
          leftTitle="HYGIENE FACTORS"
          leftColor={IEFE.amber}
          leftClipart="shared_assets/clipart/bank.svg"
          leftPoints={[
            "Fair market salary",
            "Clean office & decent tools",
            "Prevents dissatisfaction",
          ]}
          rightTitle="MOTIVATORS"
          rightColor={IEFE.emerald}
          rightClipart="shared_assets/clipart/trophy.svg"
          rightPoints={[
            "Challenging engineering work",
            "Recognition & ownership",
            "Actually ignites drive!",
          ]}
          rightDelaySec={5.0}
          gifSrc="shared_assets/gifs_extra/react_31.gif"
          bottomTip="Fix Hygiene first, then fuel Motivators!"
          brands={[{ label: "Hygiene ≠ Motivator", color: IEFE.red }]}
        />
      </Sequence>

      <Sequence from={sOutro} durationInFrames={total - sOutro}>
        <IefeOutroCard takeaway="Hygiene (Pay/Tools) Prevents Quitting; Motivators (Growth/Ownership) Ignite Drive" />
      </Sequence>
      <IefeSafeCaptions cues={cues} accent={IEFE.cyan} />
      <IefeProgressBar accent={IEFE.cyan} />
    </AbsoluteFill>
  );
};
