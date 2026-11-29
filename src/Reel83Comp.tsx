import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { IEFE, IefeGridBg, IefeOutroCard, IefeOwlBug, IefeProgressBar, IefeSafeCaptions, secToFrame } from "./IefeChrome";
import { ClipartMatrixStage, HeroVisualHookStage, MetricBarsStage, PipelineFlowStage, SplitArenaStage } from "./IefeStagePrimitives";
import cues from "../public/reel83/cues_reel83.json";

export const Reel83Comp: React.FC = () => {
  const s1 = 0;
  const s2 = secToFrame(20.488);
  const sOutro = secToFrame(39.188);
  const total = 1275;
  return (
    <AbsoluteFill style={{ backgroundColor: IEFE.obsidian }}>
      <IefeGridBg accent={IEFE.amber} />
      <IefeOwlBug topicTag="IEFE // IT248 5.3" archetypeTag="STP STRATEGY #83" accent={IEFE.amber} />
      <Audio src={staticFile("reel83/vo_reel83.mp3")} volume={1.0} />
      <Audio src={staticFile("shared_assets/bgm_arena.mp3")} volume={0.08} loop />
      <Sequence from={s1} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Pop_High_Short.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={s2} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Percussion_Snap.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={sOutro} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Accept_Glassy_Snap.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={s1} durationInFrames={s2 - s1}>
        <HeroVisualHookStage
          badge="MARKETING STRATEGY // DON'T TARGET EVERYONE"
          headline="Market to 'Everyone in Nepal' = Market to Nobody!"
          subline="Run STP before spending a single rupee on ads."
          accent={IEFE.amber}
          heroClipart="shared_assets/clipart/magnifying_glass_tilted_left.svg"
          secondaryClipart="shared_assets/clipart/megaphone.svg"
          gifSrc="shared_assets/gifs_extra/react_11.gif"
          brands={[{ label: "Pathao", color: IEFE.red }]}
          
        />
      </Sequence>
      <Sequence from={s2} durationInFrames={sOutro - s2}>
        <PipelineFlowStage
          badge="STP 3-STEP FUNNEL"
          title="Segmentation → Targeting → Positioning"
          accent={IEFE.amber}
          steps={[{ label: "Segmentation", sub: "Slice market by demographics, geo & needs", clipart: "shared_assets/clipart/abacus.svg", color: IEFE.cyan, delaySec: 0.0 }, { label: "Targeting", sub: "Pick 1 high-pain beachhead segment first", clipart: "shared_assets/clipart/pushpin.svg", color: IEFE.amber, delaySec: 5.34 }, { label: "Positioning", sub: "Own 1 clear promise (Pathao = fast urban rides)", clipart: "shared_assets/clipart/trophy.svg", color: IEFE.emerald, delaySec: 10.69 }]}
          gifSrc="shared_assets/gifs_extra/react_44.gif"
          brands={[]}
        />
      </Sequence>
      <Sequence from={sOutro} durationInFrames={total - sOutro}>
        <IefeOutroCard takeaway="Run STP First: Segmentation -> Targeting (Beachhead) -> Positioning" />
      </Sequence>
      <IefeSafeCaptions cues={cues} accent={IEFE.amber} />
      <IefeProgressBar accent={IEFE.amber} />
    </AbsoluteFill>
  );
};
