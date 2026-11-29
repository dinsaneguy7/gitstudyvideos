import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { IEFE, IefeGridBg, IefeOutroCard, IefeOwlBug, IefeProgressBar, IefeSafeCaptions, secToFrame } from "./IefeChrome";
import { ClipartMatrixStage, HeroVisualHookStage, MetricBarsStage, PipelineFlowStage, SplitArenaStage } from "./IefeStagePrimitives";
import cues from "../public/reel94/cues_reel94.json";

export const Reel94Comp: React.FC = () => {
  const s1 = 0;
  const s2 = secToFrame(7.088);
  const sOutro = secToFrame(30.863);
  const total = 1050;
  return (
    <AbsoluteFill style={{ backgroundColor: IEFE.obsidian }}>
      <IefeGridBg accent={IEFE.violet} />
      <IefeOwlBug topicTag="IEFE // IT248 5.4" archetypeTag="BRAND EQUITY #94" accent={IEFE.violet} />
      <Audio src={staticFile("reel94/vo_reel94.mp3")} volume={1.0} />
      <Audio src={staticFile("shared_assets/bgm_arena.mp3")} volume={0.08} loop />
      <Sequence from={s1} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Ting_Coins.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={s2} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Accept_Glassy_Snap.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={s1} durationInFrames={s2 - s1}>
        <HeroVisualHookStage
          badge="BRAND EQUITY // PRICING POWER"
          headline="Why People Pay Double for Trusted Brands!"
          subline="Brand equity lowers CAC and protects your margins."
          accent={IEFE.violet}
          heroClipart="shared_assets/clipart/money_bag.svg"
          secondaryClipart="shared_assets/clipart/handshake.svg"
          gifSrc="shared_assets/gifs_extra/react_32.gif"
          brands={[{ label: "Apple", color: IEFE.chalk }]}
          
        />
      </Sequence>
      <Sequence from={s2} durationInFrames={sOutro - s2}>
        <ClipartMatrixStage
          badge="3 DRIVERS OF BRAND EQUITY"
          title="Storytelling + Community + Quality"
          accent={IEFE.violet}
          tiles={[{ src: "shared_assets/clipart/memo.svg", label: "Founder Story", sub: "Authentic mission", color: IEFE.amber, delaySec: 0.0 }, { src: "shared_assets/clipart/globe_showing_asia_australia.svg", label: "Community", sub: "Campus ambassadors & Discord", color: IEFE.cyan, delaySec: 5.28 }, { src: "shared_assets/clipart/check_mark_button.svg", label: "Consistent UX", sub: "Zero broken promises", color: IEFE.emerald, delaySec: 10.57 }, { src: "shared_assets/clipart/chart_increasing.svg", label: "Exam Link", sub: "Lower CAC + Higher LTV", color: IEFE.violet, delaySec: 15.85 }]}
          gifSrc="shared_assets/gifs_extra/react_56.gif"
          footerText="Link Brand Equity → Lower CAC & Higher LTV!"
          brands={[]}
        />
      </Sequence>
      <Sequence from={sOutro} durationInFrames={total - sOutro}>
        <IefeOutroCard takeaway="Brand Equity (Storytelling + Community + Quality) = Lower CAC & Higher LTV" />
      </Sequence>
      <IefeSafeCaptions cues={cues} accent={IEFE.violet} />
      <IefeProgressBar accent={IEFE.violet} />
    </AbsoluteFill>
  );
};
