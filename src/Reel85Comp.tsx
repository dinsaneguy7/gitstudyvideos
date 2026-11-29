import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { IEFE, IefeGridBg, IefeOutroCard, IefeOwlBug, IefeProgressBar, IefeSafeCaptions, secToFrame } from "./IefeChrome";
import { ClipartMatrixStage, HeroVisualHookStage, MetricBarsStage, PipelineFlowStage, SplitArenaStage } from "./IefeStagePrimitives";
import cues from "../public/reel85/cues_reel85.json";

export const Reel85Comp: React.FC = () => {
  const s1 = 0;
  const s2 = secToFrame(19.7);
  const sOutro = secToFrame(44.538);
  const total = 1455;
  return (
    <AbsoluteFill style={{ backgroundColor: IEFE.obsidian }}>
      <IefeGridBg accent={IEFE.emerald} />
      <IefeOwlBug topicTag="IEFE // IT248 5.3" archetypeTag="PRICING STRATEGY #85" accent={IEFE.emerald} />
      <Audio src={staticFile("reel85/vo_reel85.mp3")} volume={1.0} />
      <Audio src={staticFile("shared_assets/bgm_tactical.mp3")} volume={0.08} loop />
      <Sequence from={s1} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Ting_Coins.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={s2} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Deny_Low_Fat_Dark.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={sOutro} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Accept_Glassy_Snap.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={s1} durationInFrames={s2 - s1}>
        <HeroVisualHookStage
          badge="PRICING TRAP // CHEAP = LOW QUALITY"
          headline="Being the Cheapest App Kills Your Margins!"
          subline="Price based on customer ROI, not just server costs."
          accent={IEFE.emerald}
          heroClipart="shared_assets/clipart/coin.svg"
          secondaryClipart="shared_assets/clipart/chart_increasing.svg"
          gifSrc="shared_assets/gifs_extra/react_27.gif"
          brands={[]}
          
        />
      </Sequence>
      <Sequence from={s2} durationInFrames={sOutro - s2}>
        <PipelineFlowStage
          badge="3 STARTUP PRICING STRATEGIES"
          title="Cost-Plus vs. Penetration vs. Value-Based"
          accent={IEFE.emerald}
          steps={[{ label: "Cost-Plus Pricing", sub: "Server/support cost + markup (ignores user value)", clipart: "shared_assets/clipart/abacus.svg", color: IEFE.amber, delaySec: 0.0 }, { label: "Penetration Pricing", sub: "Low/free entry to grab rapid market share", clipart: "shared_assets/clipart/rocket.svg", color: IEFE.cyan, delaySec: 7.1 }, { label: "Value-Based Pricing", sub: "Save NPR 20k/mo → charge NPR 2k (10× ROI!)", clipart: "shared_assets/clipart/money_bag.svg", color: IEFE.emerald, delaySec: 14.19 }]}
          gifSrc="shared_assets/gifs_extra/react_47.gif"
          brands={[]}
        />
      </Sequence>
      <Sequence from={sOutro} durationInFrames={total - sOutro}>
        <IefeOutroCard takeaway="Cost-Plus vs Penetration vs Value-Based Pricing (Charge on ROI Created)" />
      </Sequence>
      <IefeSafeCaptions cues={cues} accent={IEFE.emerald} />
      <IefeProgressBar accent={IEFE.emerald} />
    </AbsoluteFill>
  );
};
