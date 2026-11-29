import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { IEFE, IefeGridBg, IefeOutroCard, IefeOwlBug, IefeProgressBar, IefeSafeCaptions, secToFrame } from "./IefeChrome";
import { HeroVisualHookStage, PipelineFlowStage } from "./IefeStagePrimitives";
import cues from "../public/reel103/cues_reel103.json";

export const Reel103Comp: React.FC = () => {
  const s1 = 0;
  const s2 = secToFrame(9.537);
  const sOutro = secToFrame(39.675);
  const total = 1305;

  return (
    <AbsoluteFill style={{ backgroundColor: IEFE.obsidian }}>
      <IefeGridBg accent={IEFE.amber} />
      <IefeOwlBug topicTag="IEFE // IT248 6.1" archetypeTag="THOMAS-KILMANN #103" accent={IEFE.amber} />
      <Audio src={staticFile("reel103/vo_reel103.mp3")} volume={1.0} />
      <Audio src={staticFile("shared_assets/bgm_tactical.mp3")} volume={0.08} loop />

      <Sequence from={s1} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Cartoon_Pops_Random_Sequence_Reverb.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={s2} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Percussion_Snap.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={sOutro} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Ting_Coins.wav")} volume={0.38} />
      </Sequence>

      <Sequence from={s1} durationInFrames={s2 - s1}>
        <HeroVisualHookStage
          badge="THOMAS-KILMANN 5 MODES"
          headline="Launch on Friday or Fix 10 More Bugs?"
          subline="Choose from 5 conflict resolution modes based on stakes."
          accent={IEFE.amber}
          heroClipart="shared_assets/clipart/stopwatch.svg"
          secondaryClipart="shared_assets/clipart/handshake.svg"
          gifSrc="shared_assets/gifs_extra/react_54.gif"
          brands={[
            { label: "Assertiveness", color: IEFE.red },
            { label: "Cooperativeness", color: IEFE.emerald },
          ]}
          trapText="Match the conflict mode to urgency & relationship stakes!"
          trapDelaySec={2.8}
        />
      </Sequence>

      <Sequence from={s2} durationInFrames={sOutro - s2}>
        <PipelineFlowStage
          badge="5 CONFLICT RESOLUTION MODES"
          title="Competing to Collaborating (Win-Win)"
          accent={IEFE.amber}
          steps={[
            {
              label: "Competing",
              sub: "High assertiveness, low coop — emergencies only",
              clipart: "shared_assets/clipart/alarm_clock.svg",
              color: IEFE.red,
              delaySec: 0.0,
            },
            {
              label: "Avoiding",
              sub: "Step back to cool tempers or skip trivial fights",
              clipart: "shared_assets/clipart/shield.svg",
              color: IEFE.grey,
              delaySec: 6.0,
            },
            {
              label: "Accommodating",
              sub: "Yield when the other person cares way more",
              clipart: "shared_assets/clipart/handshake.svg",
              color: IEFE.cyan,
              delaySec: 11.8,
            },
            {
              label: "Compromising",
              sub: "Split the difference fast so work keeps moving",
              clipart: "shared_assets/clipart/balance_scale.svg",
              color: IEFE.amber,
              delaySec: 16.3,
            },
            {
              label: "Collaborating (Win-Win)",
              sub: "Integrates core needs for equity & product",
              clipart: "shared_assets/clipart/trophy.svg",
              color: IEFE.emerald,
              delaySec: 21.2,
            },
          ]}
          gifSrc="shared_assets/gifs_extra/react_63.gif"
          brands={[
            { label: "Thomas-Kilmann", color: IEFE.amber },
            { label: "Equity = Collaborate", color: IEFE.emerald },
          ]}
        />
      </Sequence>

      <Sequence from={sOutro} durationInFrames={total - sOutro}>
        <IefeOutroCard takeaway="Thomas-Kilmann: Competing, Avoiding, Accommodating, Compromising, Collaborating" />
      </Sequence>
      <IefeSafeCaptions cues={cues} accent={IEFE.amber} />
      <IefeProgressBar accent={IEFE.amber} />
    </AbsoluteFill>
  );
};
