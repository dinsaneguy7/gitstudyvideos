import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { IEFE, IefeGridBg, IefeOutroCard, IefeOwlBug, IefeProgressBar, IefeSafeCaptions, secToFrame } from "./IefeChrome";
import { ClipartMatrixStage, HeroVisualHookStage, MetricBarsStage, PipelineFlowStage, SplitArenaStage } from "./IefeStagePrimitives";
import cues from "../public/reel79/cues_reel79.json";

export const Reel79Comp: React.FC = () => {
  const s1 = 0;
  const s2 = secToFrame(23.062);
  const sOutro = secToFrame(42.938);
  const total = 1410;
  return (
    <AbsoluteFill style={{ backgroundColor: IEFE.obsidian }}>
      <IefeGridBg accent={IEFE.emerald} />
      <IefeOwlBug topicTag="IEFE // IT248 5.2" archetypeTag="CASH FLOW BUCKETS #79" accent={IEFE.emerald} />
      <Audio src={staticFile("reel79/vo_reel79.mp3")} volume={1.0} />
      <Audio src={staticFile("shared_assets/bgm_iefe.mp3")} volume={0.08} loop />
      <Sequence from={s1} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Ting_Coins.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={s2} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Foley_Coin_Flip_Single_Fast.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={sOutro} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Accept_Glassy_Snap.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={s1} durationInFrames={s2 - s1}>
        <HeroVisualHookStage
          badge="CASH FLOW MANAGEMENT // SURVIVAL"
          headline="Profitable on Paper—Dead on Friday Payroll!"
          subline="Track real cash across Operating, Investing, and Financing."
          accent={IEFE.emerald}
          heroClipart="shared_assets/clipart/money_bag.svg"
          secondaryClipart="shared_assets/clipart/stopwatch.svg"
          gifSrc="shared_assets/gifs_extra/react_13.gif"
          brands={[]}
          trapText="Runway = Cash Balance ÷ Monthly Net Burn Rate!"
        />
      </Sequence>
      <Sequence from={s2} durationInFrames={sOutro - s2}>
        <MetricBarsStage
          badge="30 LAKH CASH ÷ 5 LAKH BURN = 6 MONTHS"
          title="3 Cash Flow Buckets & Runway"
          accent={IEFE.emerald}
          bars={[{ label: "Operating Cash", valueLabel: "Sales - Salaries/Cloud", pct: 85, color: IEFE.emerald, clipart: "shared_assets/clipart/laptop.svg", delaySec: 0.0 }, { label: "Investing Cash", valueLabel: "Laptops & Equipment", pct: 40, color: IEFE.cyan, clipart: "shared_assets/clipart/gear.svg", delaySec: 1.4 }, { label: "Financing Cash", valueLabel: "Equity & Loans Raised", pct: 65, color: IEFE.amber, clipart: "shared_assets/clipart/bank.svg", delaySec: 2.8 }]}
          formula="Net Burn = Cash Out - Cash In | Runway = Cash / Burn"
          gifSrc="shared_assets/gifs_extra/react_35.gif"
          brands={[]}
        />
      </Sequence>
      <Sequence from={sOutro} durationInFrames={total - sOutro}>
        <IefeOutroCard takeaway="Operating/Investing/Financing Cash + Runway = Cash / Net Burn Rate" />
      </Sequence>
      <IefeSafeCaptions cues={cues} accent={IEFE.emerald} />
      <IefeProgressBar accent={IEFE.emerald} />
    </AbsoluteFill>
  );
};
