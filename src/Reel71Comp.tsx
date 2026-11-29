import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { IEFE, IefeGridBg, IefeOutroCard, IefeOwlBug, IefeProgressBar, IefeSafeCaptions, secToFrame } from "./IefeChrome";
import { ClipartMatrixStage, HeroVisualHookStage, MetricBarsStage, PipelineFlowStage, SplitArenaStage } from "./IefeStagePrimitives";
import cues from "../public/reel71/cues_reel71.json";

export const Reel71Comp: React.FC = () => {
  const s1 = 0;
  const s2 = secToFrame(9.088);
  const s3 = secToFrame(28.8);
  const sOutro = secToFrame(48.05);
  const total = 1560;
  return (
    <AbsoluteFill style={{ backgroundColor: IEFE.obsidian }}>
      <IefeGridBg accent={IEFE.emerald} />
      <IefeOwlBug topicTag="IEFE // IT248 4.4" archetypeTag="CASE STUDY: FINTECH #71" accent={IEFE.emerald} />
      <Audio src={staticFile("reel71/vo_reel71.mp3")} volume={1.0} />
      <Audio src={staticFile("shared_assets/bgm_tactical.mp3")} volume={0.08} loop />
      <Sequence from={s1} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Sci-Fi_Ping_Down.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={s2} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Ting_Coins.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={s3} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Accept_Glassy_Snap.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={s1} durationInFrames={s2 - s1}>
        <HeroVisualHookStage
          badge="CASE STUDY // ESEWA & KHALTI COMPLIANCE"
          headline="Moving Crores Without Money Laundering!"
          subline="NRB compliance isn't red tape—it's the fintech trust moat."
          accent={IEFE.emerald}
          heroClipart="shared_assets/clipart/credit_card.svg"
          secondaryClipart="shared_assets/clipart/locked.svg"
          gifSrc="shared_assets/gifs_extra/react_14.gif"
          brands={[{ label: "eSewa", color: IEFE.emerald }, { label: "Khalti", color: IEFE.violet }, { label: "NRB", color: IEFE.cyan }]}
          trapText="Unverified wallets face strict NRB transaction caps!"
        />
      </Sequence>
      <Sequence from={s2} durationInFrames={s3 - s2}>
        <ClipartMatrixStage
          badge="3 FINTECH REGULATORY PILLARS"
          title="How Nepali Wallets Stay Compliant"
          accent={IEFE.emerald}
          tiles={[{ src: "shared_assets/clipart/magnifying_glass_tilted_left.svg", label: "KYC & AML", sub: "ID check + anti-money laundering", color: IEFE.cyan, delaySec: 0.0 }, { src: "shared_assets/clipart/bank.svg", label: "Bank Escrow", sub: "Customer funds held in trust", color: IEFE.emerald, delaySec: 4.38 }, { src: "shared_assets/clipart/abacus.svg", label: "NRB Caps", sub: "Daily & monthly wallet limits", color: IEFE.amber, delaySec: 8.76 }, { src: "shared_assets/clipart/shield.svg", label: "ETA 2063 2FA", sub: "Anti-OTP phishing defense", color: IEFE.red, delaySec: 13.14 }]}
          gifSrc="shared_assets/gifs_extra/react_38.gif"
          footerText="Compliance = Millions trusting your wallet!"
          brands={[{ label: "Fonepay", color: IEFE.red }]}
        />
      </Sequence>
      <Sequence from={s3} durationInFrames={sOutro - s3}>
        <SplitArenaStage
          badge="TRUST MOAT ANALYSIS"
          title="Shortcut Startup vs. NRB-Compliant Wallet"
          leftTitle="UNREGULATED APP"
          leftColor={IEFE.red}
          leftClipart="shared_assets/clipart/warning.svg"
          leftPoints={["Zero KYC checks", "Shut down by NRB", "Zero user trust"]}
          rightTitle="ESEWA / KHALTI"
          rightColor={IEFE.emerald}
          rightClipart="shared_assets/clipart/check_mark_button.svg"
          rightPoints={["Full KYC + AML logs", "Bank escrow protection", "Nationwide adoption"]}
          rightDelaySec={2.5}
          gifSrc="shared_assets/gifs_extra/react_40.gif"
          bottomTip="Compliance is a competitive moat in fintech!"
          brands={[]}
        />
      </Sequence>
      <Sequence from={sOutro} durationInFrames={total - sOutro}>
        <IefeOutroCard takeaway="eSewa & Khalti: NRB KYC/AML + Escrow + ETA 2063 2FA Trust Moat" />
      </Sequence>
      <IefeSafeCaptions cues={cues} accent={IEFE.emerald} />
      <IefeProgressBar accent={IEFE.emerald} />
    </AbsoluteFill>
  );
};
