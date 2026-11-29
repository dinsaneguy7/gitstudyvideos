import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { IEFE, IefeGridBg, IefeOutroCard, IefeOwlBug, IefeProgressBar, IefeSafeCaptions, secToFrame } from "./IefeChrome";
import { ClipartMatrixStage, HeroVisualHookStage, MetricBarsStage, PipelineFlowStage, SplitArenaStage } from "./IefeStagePrimitives";
import cues from "../public/reel81/cues_reel81.json";

export const Reel81Comp: React.FC = () => {
  const s1 = 0;
  const s2 = secToFrame(17.887);
  const sOutro = secToFrame(41.425);
  const total = 1365;
  return (
    <AbsoluteFill style={{ backgroundColor: IEFE.obsidian }}>
      <IefeGridBg accent={IEFE.cyan} />
      <IefeOwlBug topicTag="IEFE // IT248 5.2" archetypeTag="3 FINANCIAL STATEMENTS #81" accent={IEFE.cyan} />
      <Audio src={staticFile("reel81/vo_reel81.mp3")} volume={1.0} />
      <Audio src={staticFile("shared_assets/bgm_synth.mp3")} volume={0.08} loop />
      <Sequence from={s1} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/A4_Printing_Paper_Rattle_Page_Turn_Tail.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={s2} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Pop_High_Short.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={sOutro} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Accept_Glassy_Snap.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={s1} durationInFrames={s2 - s1}>
        <HeroVisualHookStage
          badge="FINANCIAL REPORTING // 3 CORE STATEMENTS"
          headline="Never Mix Up P&L, Balance Sheet & Cash Flow!"
          subline="Each statement answers a completely different investor question."
          accent={IEFE.cyan}
          heroClipart="shared_assets/clipart/bar_chart.svg"
          secondaryClipart="shared_assets/clipart/balance_scale.svg"
          gifSrc="shared_assets/gifs_extra/react_22.gif"
          brands={[]}
          
        />
      </Sequence>
      <Sequence from={s2} durationInFrames={sOutro - s2}>
        <ClipartMatrixStage
          badge="EXAM MEMORY TRICK"
          title="Movie vs. Photo vs. Oxygen Meter"
          accent={IEFE.cyan}
          tiles={[{ src: "shared_assets/clipart/chart_increasing.svg", label: "Income (P&L)", sub: "Revenue - Expenses (Profit)", color: IEFE.emerald, delaySec: 0.0 }, { src: "shared_assets/clipart/balance_scale.svg", label: "Balance Sheet", sub: "Assets = Liab. + Equity", color: IEFE.cyan, delaySec: 5.23 }, { src: "shared_assets/clipart/money_bag.svg", label: "Cash Flow", sub: "Real cash in & out (Survival)", color: IEFE.amber, delaySec: 10.46 }, { src: "shared_assets/clipart/check_mark_button.svg", label: "Investor Ready", sub: "All 3 required for pitches", color: IEFE.violet, delaySec: 15.69 }]}
          gifSrc="shared_assets/gifs_extra/react_40.gif"
          footerText="P&L = Movie | Balance Sheet = Photo | Cash Flow = Oxygen!"
          brands={[]}
        />
      </Sequence>
      <Sequence from={sOutro} durationInFrames={total - sOutro}>
        <IefeOutroCard takeaway="P&L = Movie of Profit | Balance Sheet = Photo of Wealth | Cash Flow = Oxygen" />
      </Sequence>
      <IefeSafeCaptions cues={cues} accent={IEFE.cyan} />
      <IefeProgressBar accent={IEFE.cyan} />
    </AbsoluteFill>
  );
};
