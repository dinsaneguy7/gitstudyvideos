import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { IEFE, IefeGridBg, IefeOutroCard, IefeOwlBug, IefeProgressBar, IefeSafeCaptions, secToFrame } from "./IefeChrome";
import { ClipartMatrixStage, HeroVisualHookStage, MetricBarsStage, PipelineFlowStage, SplitArenaStage } from "./IefeStagePrimitives";
import cues from "../public/reel69/cues_reel69.json";

export const Reel69Comp: React.FC = () => {
  const s1 = 0;
  const s2 = secToFrame(10.075);
  const s3 = secToFrame(33.65);
  const sOutro = secToFrame(50.575);
  const total = 1635;
  return (
    <AbsoluteFill style={{ backgroundColor: IEFE.obsidian }}>
      <IefeGridBg accent={IEFE.emerald} />
      <IefeOwlBug topicTag="IEFE // IT248 4.4" archetypeTag="SSF & TERMINATION #69" accent={IEFE.emerald} />
      <Audio src={staticFile("reel69/vo_reel69.mp3")} volume={1.0} />
      <Audio src={staticFile("shared_assets/bgm_synth.mp3")} volume={0.08} loop />
      <Sequence from={s1} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Ting_Coins.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={s2} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Accept_Glassy_Snap.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={s3} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/A4_Printing_Paper_Rattle_Page_Turn_Tail.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={s1} durationInFrames={s2 - s1}>
        <HeroVisualHookStage
          badge="SOCIAL SECURITY FUND (SSF) ACT 2074"
          headline="Why Top Engineers Leave Unregistered Startups"
          subline="SSF + Gratuity = 31% monthly safety net & investor trust."
          accent={IEFE.emerald}
          heroClipart="shared_assets/clipart/shield.svg"
          secondaryClipart="shared_assets/clipart/money_bag.svg"
          gifSrc="shared_assets/gifs_extra/react_17.gif"
          brands={[]}
          trapText="Firing without written warnings & show-cause notice is illegal!"
        />
      </Sequence>
      <Sequence from={s2} durationInFrames={s3 - s2}>
        <MetricBarsStage
          badge="SSF MONTHLY CONTRIBUTION BREAKDOWN"
          title="31% of Basic Salary → SSF"
          accent={IEFE.emerald}
          bars={[{ label: "Employer Contribution", valueLabel: "20% Top-Up", pct: 65, color: IEFE.emerald, clipart: "shared_assets/clipart/bank.svg", delaySec: 0.0 }, { label: "Employee Deduction", valueLabel: "11% Basic", pct: 35, color: IEFE.cyan, clipart: "shared_assets/clipart/coin.svg", delaySec: 1.4 }, { label: "Total Protection Pool", valueLabel: "31% Combined", pct: 100, color: IEFE.amber, clipart: "shared_assets/clipart/shield.svg", delaySec: 2.8 }]}
          formula="Covers Medical + Maternity + Accident + Pension"
          gifSrc="shared_assets/gifs_extra/react_32.gif"
          brands={[]}
        />
      </Sequence>
      <Sequence from={s3} durationInFrames={sOutro - s3}>
        <PipelineFlowStage
          badge="LEGAL TERMINATION DUE PROCESS"
          title="Never Fire on a Whim"
          accent={IEFE.emerald}
          steps={[{ label: "Written Warning", sub: "Document performance or conduct issue", clipart: "shared_assets/clipart/memo.svg", color: IEFE.amber, delaySec: 0.0 }, { label: "Show-Cause Notice", sub: "Give fair opportunity to explain", clipart: "shared_assets/clipart/clipboard.svg", color: IEFE.cyan, delaySec: 4.84 }, { label: "Fair Severance / Gratuity", sub: "Settle all accrued leave & benefits", clipart: "shared_assets/clipart/check_mark_button.svg", color: IEFE.emerald, delaySec: 9.67 }]}
          gifSrc="shared_assets/gifs_extra/react_34.gif"
          brands={[]}
        />
      </Sequence>
      <Sequence from={sOutro} durationInFrames={total - sOutro}>
        <IefeOutroCard takeaway="SSF = 11% Employee + 20% Employer (31%) + Fair Termination Due Process" />
      </Sequence>
      <IefeSafeCaptions cues={cues} accent={IEFE.emerald} />
      <IefeProgressBar accent={IEFE.emerald} />
    </AbsoluteFill>
  );
};
