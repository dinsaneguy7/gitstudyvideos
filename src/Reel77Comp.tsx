import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { IEFE, IefeGridBg, IefeOutroCard, IefeOwlBug, IefeProgressBar, IefeSafeCaptions, secToFrame } from "./IefeChrome";
import { ClipartMatrixStage, HeroVisualHookStage, MetricBarsStage, PipelineFlowStage, SplitArenaStage } from "./IefeStagePrimitives";
import cues from "../public/reel77/cues_reel77.json";

export const Reel77Comp: React.FC = () => {
  const s1 = 0;
  const s2 = secToFrame(13.637);
  const sOutro = secToFrame(44.038);
  const total = 1440;
  return (
    <AbsoluteFill style={{ backgroundColor: IEFE.obsidian }}>
      <IefeGridBg accent={IEFE.cyan} />
      <IefeOwlBug topicTag="IEFE // IT248 5.2" archetypeTag="BUDGETING DUEL #77" accent={IEFE.cyan} />
      <Audio src={staticFile("reel77/vo_reel77.mp3")} volume={1.0} />
      <Audio src={staticFile("shared_assets/bgm_synth.mp3")} volume={0.08} loop />
      <Sequence from={s1} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/A4_Printing_Paper_Rattle_Page_Turn_Tail.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={s2} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Pop_High_Short.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={sOutro} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Accept_Glassy_Snap.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={s1} durationInFrames={s2 - s1}>
        <HeroVisualHookStage
          badge="BUDGETING TECHNIQUES // STOP BLEEDING CASH"
          headline="Copy-Pasting Last Year's Budget Hides Waste!"
          subline="Incremental vs. Zero-Based Budgeting (ZBB) for startups."
          accent={IEFE.cyan}
          heroClipart="shared_assets/clipart/abacus.svg"
          secondaryClipart="shared_assets/clipart/money_with_wings.svg"
          gifSrc="shared_assets/gifs_extra/react_10.gif"
          brands={[{ label: "AWS", color: IEFE.amber }]}
          
        />
      </Sequence>
      <Sequence from={s2} durationInFrames={sOutro - s2}>
        <SplitArenaStage
          badge="INCREMENTAL VS. ZERO-BASED"
          title="Which Budget Fits Startups?"
          leftTitle="INCREMENTAL"
          leftColor={IEFE.amber}
          leftClipart="shared_assets/clipart/file_folder.svg"
          leftPoints={["Last year \u00b1 10%", "Fast for stable firms", "Hides dead SaaS tools"]}
          rightTitle="ZERO-BASED (ZBB)"
          rightColor={IEFE.emerald}
          rightClipart="shared_assets/clipart/check_mark_button.svg"
          rightPoints={["Starts at NPR 0 each Q", "Every AWS/ad NPR justified", "Cuts burn fast"]}
          rightDelaySec={2.5}
          gifSrc="shared_assets/gifs_extra/react_31.gif"
          bottomTip="Hybrid: steady salaries + zero-based ad & cloud spend!"
          brands={[]}
        />
      </Sequence>
      <Sequence from={sOutro} durationInFrames={total - sOutro}>
        <IefeOutroCard takeaway="Incremental (Last Year +10%) vs Zero-Based Budgeting (Justify Every NPR From 0)" />
      </Sequence>
      <IefeSafeCaptions cues={cues} accent={IEFE.cyan} />
      <IefeProgressBar accent={IEFE.cyan} />
    </AbsoluteFill>
  );
};
