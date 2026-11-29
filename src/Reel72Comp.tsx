import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { IEFE, IefeGridBg, IefeOutroCard, IefeOwlBug, IefeProgressBar, IefeSafeCaptions, secToFrame } from "./IefeChrome";
import { ClipartMatrixStage, HeroVisualHookStage, MetricBarsStage, PipelineFlowStage, SplitArenaStage } from "./IefeStagePrimitives";
import cues from "../public/reel72/cues_reel72.json";

export const Reel72Comp: React.FC = () => {
  const s1 = 0;
  const s2 = secToFrame(19.925);
  const sOutro = secToFrame(42.85);
  const total = 1410;
  return (
    <AbsoluteFill style={{ backgroundColor: IEFE.obsidian }}>
      <IefeGridBg accent={IEFE.cyan} />
      <IefeOwlBug topicTag="IEFE // IT248 4.4" archetypeTag="SAAS LAUNCH CHECKLIST #72" accent={IEFE.cyan} />
      <Audio src={staticFile("reel72/vo_reel72.mp3")} volume={1.0} />
      <Audio src={staticFile("shared_assets/bgm_synth.mp3")} volume={0.08} loop />
      <Sequence from={s1} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Pop_High_Short.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={s2} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Accept_Glassy_Snap.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={sOutro} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Ting_Coins.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={s1} durationInFrames={s2 - s1}>
        <HeroVisualHookStage
          badge="PRACTICAL LAB // NEPALI SAAS LAUNCH"
          headline="Launch Tomorrow With Zero Legal Fines!"
          subline="Your 4-step legal due-diligence checklist for Nepali startups."
          accent={IEFE.cyan}
          heroClipart="shared_assets/clipart/rocket.svg"
          secondaryClipart="shared_assets/clipart/check_mark_button.svg"
          gifSrc="shared_assets/gifs_extra/react_41.gif"
          brands={[{ label: "GitHub", color: IEFE.chalk }, { label: "AWS", color: IEFE.amber }]}
          
        />
      </Sequence>
      <Sequence from={s2} durationInFrames={sOutro - s2}>
        <PipelineFlowStage
          badge="4-STEP LEGAL LAUNCH SEQUENCE"
          title="Pass Angel Investor Due Diligence"
          accent={IEFE.cyan}
          steps={[{ label: "OCR Pvt. Ltd.", sub: "Incorporate under Company Act 2063", clipart: "shared_assets/clipart/bank.svg", color: IEFE.amber, delaySec: 0.0 }, { label: "Ward + PAN / VAT", sub: "Local permit + IRD tax ID (>30L VAT)", clipart: "shared_assets/clipart/coin.svg", color: IEFE.cyan, delaySec: 5.09 }, { label: "Trademark + MIT Code", sub: "PDTA 2022 logo + clean OSS licenses", clipart: "shared_assets/clipart/shield.svg", color: IEFE.violet, delaySec: 10.19 }, { label: "ETA + Labor Act 2074", sub: "T&Cs, Privacy Policy, Contracts & SSF", clipart: "shared_assets/clipart/handshake.svg", color: IEFE.emerald, delaySec: 15.28 }]}
          gifSrc="shared_assets/gifs_extra/react_42.gif"
          brands={[{ label: "eSewa", color: IEFE.emerald }]}
        />
      </Sequence>
      <Sequence from={sOutro} durationInFrames={total - sOutro}>
        <IefeOutroCard takeaway="Launch Checklist: OCR -> Ward/PAN -> Trademark/MIT -> ETA & Labor" />
      </Sequence>
      <IefeSafeCaptions cues={cues} accent={IEFE.cyan} />
      <IefeProgressBar accent={IEFE.cyan} />
    </AbsoluteFill>
  );
};
