import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { IEFE, IefeGridBg, IefeOutroCard, IefeOwlBug, IefeProgressBar, IefeSafeCaptions, secToFrame } from "./IefeChrome";
import { ClipartMatrixStage, HeroVisualHookStage, MetricBarsStage, PipelineFlowStage, SplitArenaStage } from "./IefeStagePrimitives";
import cues from "../public/reel87/cues_reel87.json";

export const Reel87Comp: React.FC = () => {
  const s1 = 0;
  const s2 = secToFrame(21.462);
  const sOutro = secToFrame(42.812);
  const total = 1395;
  return (
    <AbsoluteFill style={{ backgroundColor: IEFE.obsidian }}>
      <IefeGridBg accent={IEFE.red} />
      <IefeOwlBug topicTag="IEFE // IT248 5.3" archetypeTag="PAID ADS & ROAS #87" accent={IEFE.red} />
      <Audio src={staticFile("reel87/vo_reel87.mp3")} volume={1.0} />
      <Audio src={staticFile("shared_assets/bgm_arena.mp3")} volume={0.08} loop />
      <Sequence from={s1} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Foley_Coin_Flip_Single_Fast.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={s2} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Ting_Coins.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={sOutro} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Deny_Low_Fat_Dark.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={s1} durationInFrames={s2 - s1}>
        <HeroVisualHookStage
          badge="PAID ADS // META, TIKTOK & GOOGLE"
          headline="Need Traffic Today? Master CPC & ROAS!"
          subline="Fix landing-page conversion BEFORE scaling paid ads."
          accent={IEFE.red}
          heroClipart="shared_assets/clipart/credit_card.svg"
          secondaryClipart="shared_assets/clipart/shopping_cart.svg"
          gifSrc="shared_assets/gifs_extra/react_36.gif"
          brands={[{ label: "Daraz", color: IEFE.amber }, { label: "Google", color: IEFE.cyan }]}
          
        />
      </Sequence>
      <Sequence from={s2} durationInFrames={sOutro - s2}>
        <MetricBarsStage
          badge="DARAZ EXAMPLE: 10K AD SPEND → 50K SALES"
          title="Paid Ad Metrics & 5× ROAS"
          accent={IEFE.red}
          bars={[{ label: "Ad Spend (CPC / CPM)", valueLabel: "NPR 10,000", pct: 20, color: IEFE.red, clipart: "shared_assets/clipart/money_with_wings.svg", delaySec: 0.0 }, { label: "Retargeted Sales", valueLabel: "NPR 50,000", pct: 100, color: IEFE.emerald, clipart: "shared_assets/clipart/shopping_cart.svg", delaySec: 1.4 }]}
          formula="ROAS = Ad Revenue ÷ Ad Cost = 5.0×"
          gifSrc="shared_assets/gifs_extra/react_49.gif"
          brands={[]}
        />
      </Sequence>
      <Sequence from={sOutro} durationInFrames={total - sOutro}>
        <IefeOutroCard takeaway="CPC vs CPM + Retargeting + ROAS = Ad Revenue / Ad Spend (5x Target)" />
      </Sequence>
      <IefeSafeCaptions cues={cues} accent={IEFE.red} />
      <IefeProgressBar accent={IEFE.red} />
    </AbsoluteFill>
  );
};
