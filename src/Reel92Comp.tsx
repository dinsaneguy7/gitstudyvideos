import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { IEFE, IefeGridBg, IefeOutroCard, IefeOwlBug, IefeProgressBar, IefeSafeCaptions, secToFrame } from "./IefeChrome";
import { ClipartMatrixStage, HeroVisualHookStage, MetricBarsStage, PipelineFlowStage, SplitArenaStage } from "./IefeStagePrimitives";
import cues from "../public/reel92/cues_reel92.json";

export const Reel92Comp: React.FC = () => {
  const s1 = 0;
  const s2 = secToFrame(13.35);
  const sOutro = secToFrame(35.062);
  const total = 1170;
  return (
    <AbsoluteFill style={{ backgroundColor: IEFE.obsidian }}>
      <IefeGridBg accent={IEFE.emerald} />
      <IefeOwlBug topicTag="IEFE // IT248 5.4" archetypeTag="NPS & LIFECYCLE #92" accent={IEFE.emerald} />
      <Audio src={staticFile("reel92/vo_reel92.mp3")} volume={1.0} />
      <Audio src={staticFile("shared_assets/bgm_synth.mp3")} volume={0.08} loop />
      <Sequence from={s1} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Sci-Fi_Ping_Down.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={s2} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Accept_Glassy_Snap.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={s1} durationInFrames={s2 - s1}>
        <HeroVisualHookStage
          badge="NET PROMOTER SCORE (NPS)"
          headline="Spot Silent Haters Before They Cancel!"
          subline="1 question (0–10): 'How likely are you to recommend us?'"
          accent={IEFE.emerald}
          heroClipart="shared_assets/clipart/megaphone.svg"
          secondaryClipart="shared_assets/clipart/bar_chart.svg"
          gifSrc="shared_assets/gifs_extra/react_21.gif"
          brands={[]}
          
        />
      </Sequence>
      <Sequence from={s2} durationInFrames={sOutro - s2}>
        <ClipartMatrixStage
          badge="NPS FORMULA & LIFECYCLE"
          title="Promoters (9–10) Minus Detractors (0–6)"
          accent={IEFE.emerald}
          tiles={[{ src: "shared_assets/clipart/trophy.svg", label: "Promoters (9–10)", sub: "Loyal advocates", color: IEFE.emerald, delaySec: 0.0 }, { src: "shared_assets/clipart/stopwatch.svg", label: "Passives (7–8)", sub: "Satisfied, not vocal", color: IEFE.amber, delaySec: 4.82 }, { src: "shared_assets/clipart/warning.svg", label: "Detractors (0–6)", sub: "Churn risk—rescue fast!", color: IEFE.red, delaySec: 9.65 }, { src: "shared_assets/clipart/rocket.svg", label: "Auto Onboarding", sub: "Tutorials + fast SLA", color: IEFE.cyan, delaySec: 14.47 }]}
          gifSrc="shared_assets/gifs_extra/react_54.gif"
          footerText="NPS = % Promoters − % Detractors!"
          brands={[]}
        />
      </Sequence>
      <Sequence from={sOutro} durationInFrames={total - sOutro}>
        <IefeOutroCard takeaway="NPS = % Promoters (9-10) - % Detractors (0-6) + Automated Lifecycle Onboarding" />
      </Sequence>
      <IefeSafeCaptions cues={cues} accent={IEFE.emerald} />
      <IefeProgressBar accent={IEFE.emerald} />
    </AbsoluteFill>
  );
};
