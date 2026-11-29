import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { IEFE, IefeGridBg, IefeOutroCard, IefeOwlBug, IefeProgressBar, IefeSafeCaptions, secToFrame } from "./IefeChrome";
import { ClipartMatrixStage, HeroVisualHookStage, MetricBarsStage } from "./IefeStagePrimitives";
import cues from "../public/reel105/cues_reel105.json";

export const Reel105Comp: React.FC = () => {
  const s1 = 0;
  const s2 = secToFrame(9.725);
  const s3 = secToFrame(31.9);
  const sOutro = secToFrame(38.688);
  const total = 1290;

  return (
    <AbsoluteFill style={{ backgroundColor: IEFE.obsidian }}>
      <IefeGridBg accent={IEFE.emerald} />
      <IefeOwlBug topicTag="IEFE // IT248 6.2" archetypeTag="ESOPS & PINK #105" accent={IEFE.emerald} />
      <Audio src={staticFile("reel105/vo_reel105.mp3")} volume={1.0} />
      <Audio src={staticFile("shared_assets/bgm_iefe.mp3")} volume={0.08} loop />

      <Sequence from={s1} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Plucks_Happy.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={s2} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Accept_Glassy_Snap.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={s3} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Foley_Coin_Flip_Single_Fast.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={sOutro} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Ting_Coins.wav")} volume={0.38} />
      </Sequence>

      <Sequence from={s1} durationInFrames={s2 - s1}>
        <HeroVisualHookStage
          badge="EQUITY & INTRINSIC DRIVE"
          headline="Kathmandu Startup vs. Giant Bank Salaries!"
          subline="Win top talent with ESOPs and Daniel Pink's 3 drivers."
          accent={IEFE.emerald}
          heroClipart="shared_assets/clipart/bank.svg"
          secondaryClipart="shared_assets/clipart/rocket.svg"
          gifSrc="shared_assets/gifs_extra/react_10.gif"
          brands={[
            { label: "ESOPs", color: IEFE.emerald },
            { label: "Autonomy", color: IEFE.cyan },
            { label: "Mastery", color: IEFE.amber },
            { label: "Purpose", color: IEFE.violet },
          ]}
          trapText="Cannot match bank cash? Offer Equity + Intrinsic Motivation!"
          trapDelaySec={2.8}
        />
      </Sequence>

      <Sequence from={s2} durationInFrames={s3 - s2}>
        <ClipartMatrixStage
          badge="RETENTION TOOLKIT"
          title="ESOPs + Daniel Pink's 3 Intrinsic Drivers"
          accent={IEFE.emerald}
          tiles={[
            {
              src: "shared_assets/clipart/money_bag.svg",
              label: "ESOPs (Equity)",
              sub: "Vested stock options turn early staff into co-owners",
              color: IEFE.emerald,
              delaySec: 0.0,
            },
            {
              src: "shared_assets/clipart/gear.svg",
              label: "1. Autonomy",
              sub: "Flexibility & ownership over how work gets done",
              color: IEFE.cyan,
              delaySec: 10.0,
            },
            {
              src: "shared_assets/clipart/laptop.svg",
              label: "2. Mastery",
              sub: "Learning cutting-edge tech & fast growth",
              color: IEFE.amber,
              delaySec: 13.5,
            },
            {
              src: "shared_assets/clipart/globe_showing_asia_australia.svg",
              label: "3. Purpose",
              sub: "Solving real Nepali problems at scale",
              color: IEFE.violet,
              delaySec: 17.0,
            },
          ]}
          gifSrc="shared_assets/gifs_extra/react_76.gif"
          footerText="Fair Base Pay + ESOPs + Fast Learning = Top Retention!"
          brands={[
            { label: "BIM / CSIT Talent", color: IEFE.cyan },
            { label: "Nepal Startups", color: IEFE.emerald },
          ]}
        />
      </Sequence>

      <Sequence from={s3} durationInFrames={sOutro - s3}>
        <MetricBarsStage
          badge="COMPENSATION + MOTIVATION"
          title="How Bootstrapped Startups Retain Engineers"
          accent={IEFE.emerald}
          bars={[
            {
              label: "Fair Base Pay (Hygiene)",
              valueLabel: "Baseline",
              pct: 75,
              color: IEFE.amber,
              clipart: "shared_assets/clipart/coin.svg",
              delaySec: 0.0,
            },
            {
              label: "ESOPs + Autonomy/Mastery/Purpose",
              valueLabel: "High Retention",
              pct: 96,
              color: IEFE.emerald,
              clipart: "shared_assets/clipart/check_mark_button.svg",
              delaySec: 1.5,
            },
          ]}
          formula="Retention = Fair Base + ESOPs + (Autonomy + Mastery + Purpose)"
          gifSrc="shared_assets/gifs_extra/react_50.gif"
          brands={[]}
        />
      </Sequence>

      <Sequence from={sOutro} durationInFrames={total - sOutro}>
        <IefeOutroCard takeaway="ESOPs + Daniel Pink's 3 Drivers (Autonomy, Mastery, Purpose) Retain Top Talent" />
      </Sequence>
      <IefeSafeCaptions cues={cues} accent={IEFE.emerald} />
      <IefeProgressBar accent={IEFE.emerald} />
    </AbsoluteFill>
  );
};
