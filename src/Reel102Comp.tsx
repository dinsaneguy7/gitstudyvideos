import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { IEFE, IefeGridBg, IefeOutroCard, IefeOwlBug, IefeProgressBar, IefeSafeCaptions, secToFrame } from "./IefeChrome";
import { HeroVisualHookStage, MetricBarsStage, SplitArenaStage } from "./IefeStagePrimitives";
import cues from "../public/reel102/cues_reel102.json";

export const Reel102Comp: React.FC = () => {
  const s1 = 0;
  const s2 = secToFrame(10.662);
  const s3 = secToFrame(29.538);
  const sOutro = secToFrame(37.737);
  const total = 1260;

  return (
    <AbsoluteFill style={{ backgroundColor: IEFE.obsidian }}>
      <IefeGridBg accent={IEFE.red} />
      <IefeOwlBug topicTag="IEFE // IT248 6.1" archetypeTag="CONFLICT TYPES #102" accent={IEFE.red} />
      <Audio src={staticFile("reel102/vo_reel102.mp3")} volume={1.0} />
      <Audio src={staticFile("shared_assets/bgm_arena.mp3")} volume={0.08} loop />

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
          badge="STARTUP CONFLICT MANAGEMENT"
          headline="Zero Disagreement = Nobody Cares!"
          subline="Separate healthy Task Conflict from toxic Relationship Conflict."
          accent={IEFE.red}
          heroClipart="shared_assets/clipart/balance_scale.svg"
          secondaryClipart="shared_assets/clipart/magnifying_glass_tilted_left.svg"
          gifSrc="shared_assets/gifs_extra/react_42.gif"
          brands={[
            { label: "Task Conflict", color: IEFE.emerald },
            { label: "Relationship Conflict", color: IEFE.red },
          ]}
          trapText="Not every argument is toxic — focus on the problem, not ego!"
          trapDelaySec={2.8}
        />
      </Sequence>

      <Sequence from={s2} durationInFrames={s3 - s2}>
        <SplitArenaStage
          badge="5-MARK DISTINCTION"
          title="Task Conflict vs. Relationship Conflict"
          leftTitle="TASK CONFLICT (HEALTHY)"
          leftColor={IEFE.emerald}
          leftClipart="shared_assets/clipart/bar_chart.svg"
          leftPoints={[
            "Product, pricing & launch debates",
            "Respectful & data-backed",
            "Improves startup decisions",
          ]}
          rightTitle="RELATIONSHIP (TOXIC)"
          rightColor={IEFE.red}
          rightClipart="shared_assets/clipart/warning.svg"
          rightPoints={[
            "Personal ego attacks & blame",
            "Silent resentment & politics",
            "Causes co-founder breakups",
          ]}
          rightDelaySec={9.7}
          gifSrc="shared_assets/gifs_extra/react_28.gif"
          bottomTip="Attack the whiteboard problem, never the person!"
          brands={[{ label: "A/B Data", color: IEFE.cyan }]}
        />
      </Sequence>

      <Sequence from={s3} durationInFrames={sOutro - s3}>
        <MetricBarsStage
          badge="PRACTICAL FIX"
          title="Use Data to Settle Product Debates"
          accent={IEFE.red}
          bars={[
            {
              label: "Whiteboard + A/B Data Debate",
              valueLabel: "+Decision Quality",
              pct: 92,
              color: IEFE.emerald,
              clipart: "shared_assets/clipart/check_mark_button.svg",
              delaySec: 0.0,
            },
            {
              label: "Personal Ego & Blame Games",
              valueLabel: "Culture Crash",
              pct: 95,
              color: IEFE.red,
              clipart: "shared_assets/clipart/cross_mark.svg",
              delaySec: 1.5,
            },
          ]}
          formula="Attack the Problem + A/B Data = Healthy Conflict"
          gifSrc="shared_assets/gifs_extra/react_46.gif"
          brands={[]}
        />
      </Sequence>

      <Sequence from={sOutro} durationInFrames={total - sOutro}>
        <IefeOutroCard takeaway="Encourage Data-Backed Task Conflict; Eliminate Ego-Driven Relationship Conflict" />
      </Sequence>
      <IefeSafeCaptions cues={cues} accent={IEFE.red} />
      <IefeProgressBar accent={IEFE.red} />
    </AbsoluteFill>
  );
};
