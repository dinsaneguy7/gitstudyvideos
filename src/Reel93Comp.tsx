import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { IEFE, IefeGridBg, IefeOutroCard, IefeOwlBug, IefeProgressBar, IefeSafeCaptions, secToFrame } from "./IefeChrome";
import { ClipartMatrixStage, HeroVisualHookStage, MetricBarsStage, PipelineFlowStage, SplitArenaStage } from "./IefeStagePrimitives";
import cues from "../public/reel93/cues_reel93.json";

export const Reel93Comp: React.FC = () => {
  const s1 = 0;
  const s2 = secToFrame(24.238);
  const sOutro = secToFrame(32.85);
  const total = 1110;
  return (
    <AbsoluteFill style={{ backgroundColor: IEFE.obsidian }}>
      <IefeGridBg accent={IEFE.amber} />
      <IefeOwlBug topicTag="IEFE // IT248 5.4" archetypeTag="BRAND IDENTITY #93" accent={IEFE.amber} />
      <Audio src={staticFile("reel93/vo_reel93.mp3")} volume={1.0} />
      <Audio src={staticFile("shared_assets/bgm_iefe.mp3")} volume={0.08} loop />
      <Sequence from={s1} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Pop_High_Short.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={s2} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Accept_Glassy_Snap.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={s1} durationInFrames={s2 - s1}>
        <HeroVisualHookStage
          badge="BRAND BUILDING ESSENTIALS"
          headline="A Logo Is NOT a Brand—Trust Is!"
          subline="Brand = the gut feeling & promise customers carry about you."
          accent={IEFE.amber}
          heroClipart="shared_assets/clipart/trophy.svg"
          secondaryClipart="shared_assets/clipart/shield.svg"
          gifSrc="shared_assets/gifs_extra/react_26.gif"
          brands={[{ label: "eSewa", color: IEFE.emerald }]}
          
        />
      </Sequence>
      <Sequence from={s2} durationInFrames={sOutro - s2}>
        <PipelineFlowStage
          badge="3 BRAND PILLARS IN NEPAL"
          title="Identity → Positioning → Trust Signals"
          accent={IEFE.amber}
          steps={[{ label: "Brand Identity", sub: "Visual logo, colors, typography & voice", clipart: "shared_assets/clipart/pushpin.svg", color: IEFE.amber, delaySec: 0.0 }, { label: "Brand Positioning", sub: "What you stand for (eSewa = reliability)", clipart: "shared_assets/clipart/light_bulb.svg", color: IEFE.cyan, delaySec: 2.46 }, { label: "Trust Signals", sub: "Nepali support, SSL & instant refunds", clipart: "shared_assets/clipart/check_mark_button.svg", color: IEFE.emerald, delaySec: 4.92 }]}
          gifSrc="shared_assets/gifs_extra/react_55.gif"
          brands={[]}
        />
      </Sequence>
      <Sequence from={sOutro} durationInFrames={total - sOutro}>
        <IefeOutroCard takeaway="Brand = Trust Promise (Identity + Positioning + Nepali Support & Refunds)" />
      </Sequence>
      <IefeSafeCaptions cues={cues} accent={IEFE.amber} />
      <IefeProgressBar accent={IEFE.amber} />
    </AbsoluteFill>
  );
};
