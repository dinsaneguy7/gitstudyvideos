import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { IEFE, IefeGridBg, IefeOutroCard, IefeOwlBug, IefeProgressBar, IefeSafeCaptions, secToFrame } from "./IefeChrome";
import { ClipartMatrixStage, HeroVisualHookStage, MetricBarsStage, PipelineFlowStage, SplitArenaStage } from "./IefeStagePrimitives";
import cues from "../public/reel90/cues_reel90.json";

export const Reel90Comp: React.FC = () => {
  const s1 = 0;
  const s2 = secToFrame(10.825);
  const sOutro = secToFrame(46.362);
  const total = 1515;
  return (
    <AbsoluteFill style={{ backgroundColor: IEFE.obsidian }}>
      <IefeGridBg accent={IEFE.violet} />
      <IefeOwlBug topicTag="IEFE // IT248 5.3" archetypeTag="PLG & FREEMIUM #90" accent={IEFE.violet} />
      <Audio src={staticFile("reel90/vo_reel90.mp3")} volume={1.0} />
      <Audio src={staticFile("shared_assets/bgm_arena.mp3")} volume={0.08} loop />
      <Sequence from={s1} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Cartoon_Pops_Random_Sequence_Reverb.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={s2} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Accept_Glassy_Snap.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={sOutro} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Ting_Coins.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={s1} durationInFrames={s2 - s1}>
        <HeroVisualHookStage
          badge="PRODUCT-LED GROWTH (PLG)"
          headline="Close Millions Without Cold Callers!"
          subline="In B2C/SMB SaaS, the product itself is the salesperson."
          accent={IEFE.violet}
          heroClipart="shared_assets/clipart/rocket.svg"
          secondaryClipart="shared_assets/clipart/mobile_phone.svg"
          gifSrc="shared_assets/gifs_extra/react_15.gif"
          brands={[{ label: "Slack", color: IEFE.violet }, { label: "Figma", color: IEFE.red }, { label: "eSewa", color: IEFE.emerald }]}
          
        />
      </Sequence>
      <Sequence from={s2} durationInFrames={sOutro - s2}>
        <SplitArenaStage
          badge="OBJECTION HANDLING + SALES CONTRAST"
          title="B2B Consultative vs. B2C PLG"
          leftTitle="B2B CONSULTATIVE"
          leftColor={IEFE.amber}
          leftClipart="shared_assets/clipart/briefcase.svg"
          leftPoints={["High ticket (NPR 5L+)", "Discovery + Demos", "Account managers"]}
          rightTitle="B2C / SMB PLG"
          rightColor={IEFE.cyan}
          rightClipart="shared_assets/clipart/laptop.svg"
          rightPoints={["5-min 'aha!' moment", "14-day trial + Excel import", "eSewa/Khalti checkout"]}
          rightDelaySec={2.5}
          gifSrc="shared_assets/gifs_extra/react_52.gif"
          bottomTip="Match sales motion to contract size!"
          brands={[]}
        />
      </Sequence>
      <Sequence from={sOutro} durationInFrames={total - sOutro}>
        <IefeOutroCard takeaway="PLG: Product Sells Itself (5-Min Aha! + Trial + Local eSewa/Khalti Paywall)" />
      </Sequence>
      <IefeSafeCaptions cues={cues} accent={IEFE.violet} />
      <IefeProgressBar accent={IEFE.violet} />
    </AbsoluteFill>
  );
};
