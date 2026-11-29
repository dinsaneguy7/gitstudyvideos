import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { IEFE, IefeGridBg, IefeOutroCard, IefeOwlBug, IefeProgressBar, IefeSafeCaptions, secToFrame } from "./IefeChrome";
import { ClipartMatrixStage, HeroVisualHookStage, MetricBarsStage, PipelineFlowStage, SplitArenaStage } from "./IefeStagePrimitives";
import cues from "../public/reel82/cues_reel82.json";

export const Reel82Comp: React.FC = () => {
  const s1 = 0;
  const s2 = secToFrame(19.55);
  const sOutro = secToFrame(48.075);
  const total = 1560;
  return (
    <AbsoluteFill style={{ backgroundColor: IEFE.obsidian }}>
      <IefeGridBg accent={IEFE.violet} />
      <IefeOwlBug topicTag="IEFE // IT248 5.2" archetypeTag="STATUTORY & MIS #82" accent={IEFE.violet} />
      <Audio src={staticFile("reel82/vo_reel82.mp3")} volume={1.0} />
      <Audio src={staticFile("shared_assets/bgm_iefe.mp3")} volume={0.08} loop />
      <Sequence from={s1} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/COMType_Typewriter_Space_Key_Typewriter_05_344_Audio_Antiques_-_Typewriter.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={s2} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Accept_Glassy_Snap.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={sOutro} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Ting_Coins.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={s1} durationInFrames={s2 - s1}>
        <HeroVisualHookStage
          badge="REPORTING TO 3 AUDIENCES"
          headline="Regulators, Investors & Founders Need Different Reports"
          subline="Transparent reporting builds VC trust & prevents IRD fines."
          accent={IEFE.violet}
          heroClipart="shared_assets/clipart/clipboard.svg"
          secondaryClipart="shared_assets/clipart/bank.svg"
          gifSrc="shared_assets/gifs_extra/react_25.gif"
          brands={[]}
          
        />
      </Sequence>
      <Sequence from={s2} durationInFrames={sOutro - s2}>
        <PipelineFlowStage
          badge="3-TIER REPORTING STACK"
          title="Statutory → Investor MIS → Internal"
          accent={IEFE.violet}
          steps={[{ label: "Statutory Audits (OCR/IRD)", sub: "Licensed auditor sign-off + VAT/TDS filings", clipart: "shared_assets/clipart/balance_scale.svg", color: IEFE.amber, delaySec: 0.0 }, { label: "Investor MIS Dashboard", sub: "Monthly MRR, Burn, Runway, CAC & Churn", clipart: "shared_assets/clipart/bar_chart.svg", color: IEFE.cyan, delaySec: 8.15 }, { label: "Weekly Unit Margins", sub: "Internal founder check to catch leaks early", clipart: "shared_assets/clipart/magnifying_glass_tilted_left.svg", color: IEFE.emerald, delaySec: 16.3 }]}
          gifSrc="shared_assets/gifs_extra/react_42.gif"
          brands={[]}
        />
      </Sequence>
      <Sequence from={sOutro} durationInFrames={total - sOutro}>
        <IefeOutroCard takeaway="Statutory Audits (OCR/IRD) + Investor MIS (MRR, Burn, CAC) + Weekly Unit Margins" />
      </Sequence>
      <IefeSafeCaptions cues={cues} accent={IEFE.violet} />
      <IefeProgressBar accent={IEFE.violet} />
    </AbsoluteFill>
  );
};
