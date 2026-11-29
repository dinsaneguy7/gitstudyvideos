import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { IEFE, IefeGridBg, IefeOutroCard, IefeOwlBug, IefeProgressBar, IefeSafeCaptions, secToFrame } from "./IefeChrome";
import { ClipartMatrixStage, HeroVisualHookStage, MetricBarsStage, PipelineFlowStage, SplitArenaStage } from "./IefeStagePrimitives";
import cues from "../public/reel86/cues_reel86.json";

export const Reel86Comp: React.FC = () => {
  const s1 = 0;
  const s2 = secToFrame(17.038);
  const sOutro = secToFrame(40.675);
  const total = 1350;
  return (
    <AbsoluteFill style={{ backgroundColor: IEFE.obsidian }}>
      <IefeGridBg accent={IEFE.amber} />
      <IefeOwlBug topicTag="IEFE // IT248 5.3" archetypeTag="ORGANIC DIGITAL #86" accent={IEFE.amber} />
      <Audio src={staticFile("reel86/vo_reel86.mp3")} volume={1.0} />
      <Audio src={staticFile("shared_assets/bgm_iefe.mp3")} volume={0.08} loop />
      <Sequence from={s1} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Pop_High_Short.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={s2} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Accept_Glassy_Snap.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={sOutro} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Plucks_Happy.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={s1} durationInFrames={s2 - s1}>
        <HeroVisualHookStage
          badge="ORGANIC DIGITAL MARKETING"
          headline="Zero TV Commercials—24/7 Free Traffic!"
          subline="SEO, Content & Social Media compound over time."
          accent={IEFE.amber}
          heroClipart="shared_assets/clipart/megaphone.svg"
          secondaryClipart="shared_assets/clipart/light_bulb.svg"
          gifSrc="shared_assets/gifs_extra/react_29.gif"
          brands={[{ label: "Google", color: IEFE.cyan }]}
          
        />
      </Sequence>
      <Sequence from={s2} durationInFrames={sOutro - s2}>
        <ClipartMatrixStage
          badge="3 ORGANIC GROWTH ENGINES"
          title="SEO + Content + Social Funnel"
          accent={IEFE.amber}
          tiles={[{ src: "shared_assets/clipart/magnifying_glass_tilted_left.svg", label: "Google SEO", sub: "Rank 24/7 for high-intent search", color: IEFE.cyan, delaySec: 0.0 }, { src: "shared_assets/clipart/memo.svg", label: "Content", sub: "Reels, guides & case studies", color: IEFE.amber, delaySec: 5.25 }, { src: "shared_assets/clipart/globe_showing_asia_australia.svg", label: "Social Funnel", sub: "Cold viewers → warm leads", color: IEFE.violet, delaySec: 10.51 }, { src: "shared_assets/clipart/chart_decreasing.svg", label: "Lower CAC", sub: "Organic compounds & cuts CAC", color: IEFE.emerald, delaySec: 15.76 }]}
          gifSrc="shared_assets/gifs_extra/react_48.gif"
          footerText="Educate buyers before pitching!"
          brands={[]}
        />
      </Sequence>
      <Sequence from={sOutro} durationInFrames={total - sOutro}>
        <IefeOutroCard takeaway="Organic Growth: SEO + Content Marketing + Social Funnel Lowers Blended CAC" />
      </Sequence>
      <IefeSafeCaptions cues={cues} accent={IEFE.amber} />
      <IefeProgressBar accent={IEFE.amber} />
    </AbsoluteFill>
  );
};
