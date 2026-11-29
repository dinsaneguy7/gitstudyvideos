import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { IEFE, IefeGridBg, IefeOutroCard, IefeOwlBug, IefeProgressBar, IefeSafeCaptions, secToFrame } from "./IefeChrome";
import { ClipartMatrixStage, HeroVisualHookStage, MetricBarsStage, PipelineFlowStage, SplitArenaStage } from "./IefeStagePrimitives";
import cues from "../public/reel67/cues_reel67.json";

export const Reel67Comp: React.FC = () => {
  const s1 = 0;
  const s2 = secToFrame(19.688);
  const s3 = secToFrame(29.025);
  const sOutro = secToFrame(48.975);
  const total = 1575;
  return (
    <AbsoluteFill style={{ backgroundColor: IEFE.obsidian }}>
      <IefeGridBg accent={IEFE.violet} />
      <IefeOwlBug topicTag="IEFE // IT248 4.3" archetypeTag="TDS & CORP TAX #67" accent={IEFE.violet} />
      <Audio src={staticFile("reel67/vo_reel67.mp3")} volume={1.0} />
      <Audio src={staticFile("shared_assets/bgm_arena.mp3")} volume={0.08} loop />
      <Sequence from={s1} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Ting_Coins.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={s2} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Deny_Low_Fat_Dark.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={s3} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Accept_Glassy_Snap.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={s1} durationInFrames={s2 - s1}>
        <HeroVisualHookStage
          badge="TAX DEDUCTED AT SOURCE (TDS)"
          headline="Paid a Freelancer 100%? You Just Broke TDS Law!"
          subline="Withhold tax at source and deposit it to IRD on payee's behalf."
          accent={IEFE.violet}
          heroClipart="shared_assets/clipart/money_with_wings.svg"
          secondaryClipart="shared_assets/clipart/warning.svg"
          gifSrc="shared_assets/gifs_extra/react_09.gif"
          brands={[{ label: "eSewa", color: IEFE.emerald }]}
          trapText="Paying full rent or non-VAT fees without TDS triggers penalties!"
        />
      </Sequence>
      <Sequence from={s2} durationInFrames={s3 - s2}>
        <ClipartMatrixStage
          badge="NEPAL TDS & CORPORATE TAX"
          title="4 Key Tax Rules for Startups"
          accent={IEFE.violet}
          tiles={[{ src: "shared_assets/clipart/bank.svg", label: "10% TDS", sub: "Office house rent", color: IEFE.amber, delaySec: 0.0 }, { src: "shared_assets/clipart/briefcase.svg", label: "15% TDS", sub: "Non-VAT service fees", color: IEFE.red, delaySec: 2.07 }, { src: "shared_assets/clipart/check_mark_button.svg", label: "1.5% TDS", sub: "VAT-registered vendors", color: IEFE.emerald, delaySec: 4.15 }, { src: "shared_assets/clipart/chart_increasing.svg", label: "25% Tax", sub: "Corp Tax (IT export rebates)", color: IEFE.cyan, delaySec: 6.22 }]}
          gifSrc="shared_assets/gifs_extra/react_21.gif"
          footerText="Deposit TDS monthly via IRD e-TDS portal!"
          brands={[]}
        />
      </Sequence>
      <Sequence from={s3} durationInFrames={sOutro - s3}>
        <PipelineFlowStage
          badge="CLEAN TDS WORKFLOW"
          title="How Startups Pay Vendors Legally"
          accent={IEFE.violet}
          steps={[{ label: "Check Vendor VAT Status", sub: "1.5% TDS if VAT-registered, else 15%", clipart: "shared_assets/clipart/magnifying_glass_tilted_left.svg", color: IEFE.cyan, delaySec: 0.0 }, { label: "Withhold & Pay Net", sub: "Transfer net amount via bank / Fonepay", clipart: "shared_assets/clipart/credit_card.svg", color: IEFE.amber, delaySec: 5.7 }, { label: "Deposit to IRD e-TDS", sub: "File under vendor PAN by 25th of next month", clipart: "shared_assets/clipart/check_mark_button.svg", color: IEFE.emerald, delaySec: 11.4 }]}
          gifSrc="shared_assets/gifs_extra/react_26.gif"
          brands={[{ label: "Fonepay", color: IEFE.red }]}
        />
      </Sequence>
      <Sequence from={sOutro} durationInFrames={total - sOutro}>
        <IefeOutroCard takeaway="TDS = Withhold Before Paying (10% Rent / 15% Non-VAT) + 25% Corp Tax" />
      </Sequence>
      <IefeSafeCaptions cues={cues} accent={IEFE.violet} />
      <IefeProgressBar accent={IEFE.violet} />
    </AbsoluteFill>
  );
};
