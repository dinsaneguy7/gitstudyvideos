import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { IEFE, IefeGridBg, IefeOutroCard, IefeOwlBug, IefeProgressBar, IefeSafeCaptions, secToFrame } from "./IefeChrome";
import { ClipartMatrixStage, HeroVisualHookStage, MetricBarsStage, PipelineFlowStage, SplitArenaStage } from "./IefeStagePrimitives";
import cues from "../public/reel78/cues_reel78.json";

export const Reel78Comp: React.FC = () => {
  const s1 = 0;
  const s2 = secToFrame(11.488);
  const sOutro = secToFrame(40.575);
  const total = 1335;
  return (
    <AbsoluteFill style={{ backgroundColor: IEFE.obsidian }}>
      <IefeGridBg accent={IEFE.violet} />
      <IefeOwlBug topicTag="IEFE // IT248 5.2" archetypeTag="ROLLING BUDGETS #78" accent={IEFE.violet} />
      <Audio src={staticFile("reel78/vo_reel78.mp3")} volume={1.0} />
      <Audio src={staticFile("shared_assets/bgm_tactical.mp3")} volume={0.08} loop />
      <Sequence from={s1} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Sci-Fi_Ping_Down.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={s2} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Accept_Glassy_Snap.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={sOutro} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Ting_Coins.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={s1} durationInFrames={s2 - s1}>
        <HeroVisualHookStage
          badge="AGILE BUDGETING // NO STATIC FICTION"
          headline="January's Static Budget Dies by March!"
          subline="Use Activity-Based & Rolling Budgets to adapt fast."
          accent={IEFE.violet}
          heroClipart="shared_assets/clipart/alarm_clock.svg"
          secondaryClipart="shared_assets/clipart/chart_increasing.svg"
          gifSrc="shared_assets/gifs_extra/react_16.gif"
          brands={[]}
          
        />
      </Sequence>
      <Sequence from={s2} durationInFrames={sOutro - s2}>
        <ClipartMatrixStage
          badge="3 AGILE BUDGET TOOLS"
          title="How Startups Control Burn"
          accent={IEFE.violet}
          tiles={[{ src: "shared_assets/clipart/gear.svg", label: "Activity-Based", sub: "Tie NPR to API calls & rides", color: IEFE.cyan, delaySec: 0.0 }, { src: "shared_assets/clipart/rocket.svg", label: "Rolling Budget", sub: "Add +1 quarter continuously", color: IEFE.emerald, delaySec: 6.46 }, { src: "shared_assets/clipart/magnifying_glass_tilted_left.svg", label: "Variance Check", sub: "Budgeted vs Actual monthly", color: IEFE.amber, delaySec: 12.93 }, { src: "shared_assets/clipart/shield.svg", label: "Runway Guard", sub: "Spot overspend early", color: IEFE.violet, delaySec: 19.39 }]}
          gifSrc="shared_assets/gifs_extra/react_33.gif"
          footerText="Monthly Variance Analysis protects your cash runway!"
          brands={[]}
        />
      </Sequence>
      <Sequence from={sOutro} durationInFrames={total - sOutro}>
        <IefeOutroCard takeaway="Activity-Based + Rolling Budget + Monthly Variance Analysis" />
      </Sequence>
      <IefeSafeCaptions cues={cues} accent={IEFE.violet} />
      <IefeProgressBar accent={IEFE.violet} />
    </AbsoluteFill>
  );
};
