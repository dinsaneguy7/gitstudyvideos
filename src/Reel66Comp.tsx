import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { IEFE, IefeGridBg, IefeOutroCard, IefeOwlBug, IefeProgressBar, IefeSafeCaptions, secToFrame } from "./IefeChrome";
import { ClipartMatrixStage, HeroVisualHookStage, MetricBarsStage, PipelineFlowStage, SplitArenaStage } from "./IefeStagePrimitives";
import cues from "../public/reel66/cues_reel66.json";

export const Reel66Comp: React.FC = () => {
  const s1 = 0;
  const s2 = secToFrame(10.912);
  const s3 = secToFrame(32.325);
  const sOutro = secToFrame(56.087);
  const total = 1800;
  return (
    <AbsoluteFill style={{ backgroundColor: IEFE.obsidian }}>
      <IefeGridBg accent={IEFE.emerald} />
      <IefeOwlBug topicTag="IEFE // IT248 4.3" archetypeTag="TAXATION MYTH-BUSTER #66" accent={IEFE.emerald} />
      <Audio src={staticFile("reel66/vo_reel66.mp3")} volume={1.0} />
      <Audio src={staticFile("shared_assets/bgm_tactical.mp3")} volume={0.08} loop />
      <Sequence from={s1} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Foley_Coin_Flip_Single_Fast.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={s2} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Ting_Coins.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={s3} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Accept_Glassy_Snap.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={s1} durationInFrames={s2 - s1}>
        <HeroVisualHookStage
          badge="IRD TAXATION // MYTH-BUSTER"
          headline="VAT 13% Is NOT Paid Out of Your Pocket!"
          subline="PAN is your tax ID; VAT is collected from customers for IRD."
          accent={IEFE.emerald}
          heroClipart="shared_assets/clipart/abacus.svg"
          secondaryClipart="shared_assets/clipart/money_bag.svg"
          gifSrc="shared_assets/gifs_extra/react_07.gif"
          brands={[{ label: "Daraz", color: IEFE.amber }]}
          trapText="PAN is mandatory Day 1; VAT triggers above threshold!"
        />
      </Sequence>
      <Sequence from={s2} durationInFrames={s3 - s2}>
        <SplitArenaStage
          badge="PAN VS. VAT (IRD NEPAL)"
          title="Direct Tax ID vs. 13% Consumption Tax"
          leftTitle="PAN (MANDATORY DAY 1)"
          leftColor={IEFE.amber}
          leftClipart="shared_assets/clipart/clipboard.svg"
          leftPoints={["Permanent Account Number", "Required for bank accounts", "Annual tax return filing"]}
          rightTitle="VAT (13% PASS-THROUGH)"
          rightColor={IEFE.emerald}
          rightClipart="shared_assets/clipart/coin.svg"
          rightPoints={["Services > NPR 30 Lakh", "Goods > NPR 50 Lakh", "Monthly e-billing & credit"]}
          rightDelaySec={2.5}
          gifSrc="shared_assets/gifs_extra/react_12.gif"
          bottomTip="IT exporters register VAT early to claim input tax credits!"
          brands={[{ label: "AWS", color: IEFE.amber }]}
        />
      </Sequence>
      <Sequence from={s3} durationInFrames={sOutro - s3}>
        <MetricBarsStage
          badge="NEPAL VAT REGISTRATION THRESHOLDS"
          title="Annual Turnover Triggers (NPR)"
          accent={IEFE.emerald}
          bars={[{ label: "Goods Turnover", valueLabel: "NPR 50 Lakh", pct: 100, color: IEFE.amber, clipart: "shared_assets/clipart/package.svg", delaySec: 0.0 }, { label: "Services / IT Turnover", valueLabel: "NPR 30 Lakh", pct: 60, color: IEFE.cyan, clipart: "shared_assets/clipart/laptop.svg", delaySec: 1.4 }, { label: "PAN Requirement", valueLabel: "NPR 0 (Day 1)", pct: 12, color: IEFE.emerald, clipart: "shared_assets/clipart/check_mark_button.svg", delaySec: 2.8 }]}
          formula="Collect 13% Output VAT - Input VAT = Remit to IRD"
          gifSrc="shared_assets/gifs_extra/react_18.gif"
          brands={[]}
        />
      </Sequence>
      <Sequence from={sOutro} durationInFrames={total - sOutro}>
        <IefeOutroCard takeaway="PAN (Day 1 Tax ID) vs VAT (13% Pass-Through > 30L Services / 50L Goods)" />
      </Sequence>
      <IefeSafeCaptions cues={cues} accent={IEFE.emerald} />
      <IefeProgressBar accent={IEFE.emerald} />
    </AbsoluteFill>
  );
};
