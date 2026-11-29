import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { IEFE, IefeGridBg, IefeOutroCard, IefeOwlBug, IefeProgressBar, IefeSafeCaptions, secToFrame } from "./IefeChrome";
import { ClipartMatrixStage, HeroVisualHookStage, MetricBarsStage, PipelineFlowStage, SplitArenaStage } from "./IefeStagePrimitives";
import cues from "../public/reel88/cues_reel88.json";

export const Reel88Comp: React.FC = () => {
  const s1 = 0;
  const s2 = secToFrame(9.025);
  const sOutro = secToFrame(36.75);
  const total = 1230;
  return (
    <AbsoluteFill style={{ backgroundColor: IEFE.obsidian }}>
      <IefeGridBg accent={IEFE.cyan} />
      <IefeOwlBug topicTag="IEFE // IT248 5.3" archetypeTag="METRICS & REFERRALS #88" accent={IEFE.cyan} />
      <Audio src={staticFile("reel88/vo_reel88.mp3")} volume={1.0} />
      <Audio src={staticFile("shared_assets/bgm_synth.mp3")} volume={0.08} loop />
      <Sequence from={s1} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Sci-Fi_Ping_Down.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={s2} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Ting_Coins.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={sOutro} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Accept_Glassy_Snap.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={s1} durationInFrames={s2 - s1}>
        <HeroVisualHookStage
          badge="VIRAL LOOPS & EXAM FORMULA SHEET"
          headline="Turn 1 User Into 3 Without Paying Zuckerberg!"
          subline="Email/SMS automation + double-sided referral loops."
          accent={IEFE.cyan}
          heroClipart="shared_assets/clipart/rocket.svg"
          secondaryClipart="shared_assets/clipart/abacus.svg"
          gifSrc="shared_assets/gifs_extra/react_39.gif"
          brands={[]}
          
        />
      </Sequence>
      <Sequence from={s2} durationInFrames={sOutro - s2}>
        <ClipartMatrixStage
          badge="4 MUST-KNOW DIGITAL METRICS"
          title="Memorize These Formulas for 5/5"
          accent={IEFE.cyan}
          tiles={[{ src: "shared_assets/clipart/pushpin.svg", label: "CTR", sub: "Clicks ÷ Impressions", color: IEFE.cyan, delaySec: 0.0 }, { src: "shared_assets/clipart/check_mark_button.svg", label: "Conversion", sub: "Signups ÷ Visitors", color: IEFE.emerald, delaySec: 6.16 }, { src: "shared_assets/clipart/money_with_wings.svg", label: "CAC", sub: "Spend ÷ New Customers", color: IEFE.red, delaySec: 12.32 }, { src: "shared_assets/clipart/money_bag.svg", label: "LTV > 3×CAC", sub: "Total Profit per User", color: IEFE.amber, delaySec: 18.48 }]}
          gifSrc="shared_assets/gifs_extra/react_50.gif"
          footerText="Golden Rule: Always verify LTV > 3 × CAC!"
          brands={[]}
        />
      </Sequence>
      <Sequence from={sOutro} durationInFrames={total - sOutro}>
        <IefeOutroCard takeaway="Email/Referral Loops + 4 Formulas: CTR, Conversion, CAC, LTV (> 3x CAC)" />
      </Sequence>
      <IefeSafeCaptions cues={cues} accent={IEFE.cyan} />
      <IefeProgressBar accent={IEFE.cyan} />
    </AbsoluteFill>
  );
};
