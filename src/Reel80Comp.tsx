import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { IEFE, IefeGridBg, IefeOutroCard, IefeOwlBug, IefeProgressBar, IefeSafeCaptions, secToFrame } from "./IefeChrome";
import { ClipartMatrixStage, HeroVisualHookStage, MetricBarsStage, PipelineFlowStage, SplitArenaStage } from "./IefeStagePrimitives";
import cues from "../public/reel80/cues_reel80.json";

export const Reel80Comp: React.FC = () => {
  const s1 = 0;
  const s2 = secToFrame(24.188);
  const sOutro = secToFrame(41.1);
  const total = 1350;
  return (
    <AbsoluteFill style={{ backgroundColor: IEFE.obsidian }}>
      <IefeGridBg accent={IEFE.amber} />
      <IefeOwlBug topicTag="IEFE // IT248 5.2" archetypeTag="WORKING CAPITAL #80" accent={IEFE.amber} />
      <Audio src={staticFile("reel80/vo_reel80.mp3")} volume={1.0} />
      <Audio src={staticFile("shared_assets/bgm_tactical.mp3")} volume={0.08} loop />
      <Sequence from={s1} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Deny_Low_Fat_Dark.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={s2} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Ting_Coins.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={sOutro} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Accept_Glassy_Snap.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={s1} durationInFrames={s2 - s1}>
        <HeroVisualHookStage
          badge="WORKING CAPITAL TRAP // 90-DAY INVOICES"
          headline="Signed a Big Client—Still Ran Out of Cash!"
          subline="Devs get paid today; enterprise clients pay 90 days later."
          accent={IEFE.amber}
          heroClipart="shared_assets/clipart/stopwatch.svg"
          secondaryClipart="shared_assets/clipart/money_with_wings.svg"
          gifSrc="shared_assets/gifs_extra/react_09.gif"
          brands={[{ label: "Khalti", color: IEFE.violet }, { label: "eSewa", color: IEFE.emerald }]}
          
        />
      </Sequence>
      <Sequence from={s2} durationInFrames={sOutro - s2}>
        <PipelineFlowStage
          badge="3 WORKING CAPITAL FIXES"
          title="Cash Is Oxygen: Pace Inflows & Outflows"
          accent={IEFE.amber}
          steps={[{ label: "Accelerate Receivables", sub: "Advance deposits, annual prepay & Khalti reminders", clipart: "shared_assets/clipart/coin.svg", color: IEFE.emerald, delaySec: 0.0 }, { label: "Negotiate Payables", sub: "Extend vendor & cloud billing terms", clipart: "shared_assets/clipart/handshake.svg", color: IEFE.cyan, delaySec: 4.83 }, { label: "Lean Inventory + Buffer", sub: "Keep 3–6 months emergency cash reserve", clipart: "shared_assets/clipart/shield.svg", color: IEFE.amber, delaySec: 9.66 }]}
          gifSrc="shared_assets/gifs_extra/react_38.gif"
          brands={[]}
        />
      </Sequence>
      <Sequence from={sOutro} durationInFrames={total - sOutro}>
        <IefeOutroCard takeaway="Speed Up Receivables (Khalti/eSewa) + Pace Payables + 3-6m Buffer" />
      </Sequence>
      <IefeSafeCaptions cues={cues} accent={IEFE.amber} />
      <IefeProgressBar accent={IEFE.amber} />
    </AbsoluteFill>
  );
};
