import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { IEFE, IefeGridBg, IefeOutroCard, IefeOwlBug, IefeProgressBar, IefeSafeCaptions, secToFrame } from "./IefeChrome";
import { ClipartMatrixStage, HeroVisualHookStage, MetricBarsStage, PipelineFlowStage, SplitArenaStage } from "./IefeStagePrimitives";
import cues from "../public/reel91/cues_reel91.json";

export const Reel91Comp: React.FC = () => {
  const s1 = 0;
  const s2 = secToFrame(14.988);
  const sOutro = secToFrame(30.775);
  const total = 1020;
  return (
    <AbsoluteFill style={{ backgroundColor: IEFE.obsidian }}>
      <IefeGridBg accent={IEFE.red} />
      <IefeOwlBug topicTag="IEFE // IT248 5.4" archetypeTag="CRM & CHURN #91" accent={IEFE.red} />
      <Audio src={staticFile("reel91/vo_reel91.mp3")} volume={1.0} />
      <Audio src={staticFile("shared_assets/bgm_tactical.mp3")} volume={0.08} loop />
      <Sequence from={s1} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Deny_Low_Fat_Dark.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={s2} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Pop_High_Short.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={sOutro} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Accept_Glassy_Snap.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={s1} durationInFrames={s2 - s1}>
        <HeroVisualHookStage
          badge="CUSTOMER RELATIONSHIP MANAGEMENT (CRM)"
          headline="New Users Cost 5–7× More Than Keeping Current Ones!"
          subline="CRM centralizes tickets, history & retention alerts."
          accent={IEFE.red}
          heroClipart="shared_assets/clipart/chart_decreasing.svg"
          secondaryClipart="shared_assets/clipart/shield.svg"
          gifSrc="shared_assets/gifs_extra/react_12.gif"
          brands={[]}
          trapText="5% monthly churn = losing half your customers every year!"
        />
      </Sequence>
      <Sequence from={s2} durationInFrames={sOutro - s2}>
        <MetricBarsStage
          badge="ACQUISITION VS. RETENTION COST"
          title="Fix Churn Before Pouring More Ad Spend"
          accent={IEFE.red}
          bars={[{ label: "New User Acquisition", valueLabel: "5×–7× Higher Cost", pct: 100, color: IEFE.red, clipart: "shared_assets/clipart/money_with_wings.svg", delaySec: 0.0 }, { label: "Retaining Existing User", valueLabel: "1× Baseline Cost", pct: 18, color: IEFE.emerald, clipart: "shared_assets/clipart/handshake.svg", delaySec: 1.4 }]}
          formula="Proactive Check-Ins + Usage Alerts = Low Churn"
          gifSrc="shared_assets/gifs_extra/react_53.gif"
          brands={[]}
        />
      </Sequence>
      <Sequence from={sOutro} durationInFrames={total - sOutro}>
        <IefeOutroCard takeaway="Acquisition Costs 5-7x Retention; 5% Monthly Churn = Half Your Users Gone Yearly" />
      </Sequence>
      <IefeSafeCaptions cues={cues} accent={IEFE.red} />
      <IefeProgressBar accent={IEFE.red} />
    </AbsoluteFill>
  );
};
