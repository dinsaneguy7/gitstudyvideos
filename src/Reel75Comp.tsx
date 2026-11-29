import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { IEFE, IefeGridBg, IefeOutroCard, IefeOwlBug, IefeProgressBar, IefeSafeCaptions, secToFrame } from "./IefeChrome";
import { ClipartMatrixStage, HeroVisualHookStage, MetricBarsStage, PipelineFlowStage, SplitArenaStage } from "./IefeStagePrimitives";
import cues from "../public/reel75/cues_reel75.json";

export const Reel75Comp: React.FC = () => {
  const s1 = 0;
  const s2 = secToFrame(18.45);
  const sOutro = secToFrame(44.837);
  const total = 1455;
  return (
    <AbsoluteFill style={{ backgroundColor: IEFE.obsidian }}>
      <IefeGridBg accent={IEFE.amber} />
      <IefeOwlBug topicTag="IEFE // IT248 5.1" archetypeTag="ANGEL VS VC DUEL #75" accent={IEFE.amber} />
      <Audio src={staticFile("reel75/vo_reel75.mp3")} volume={1.0} />
      <Audio src={staticFile("shared_assets/bgm_arena.mp3")} volume={0.08} loop />
      <Sequence from={s1} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Foley_Coin_Flip_Single_Fast.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={s2} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Percussion_Snap.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={sOutro} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Accept_Glassy_Snap.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={s1} durationInFrames={s2 - s1}>
        <HeroVisualHookStage
          badge="WHOSE WALLET IS IT?"
          headline="Angel Investor vs. Venture Capitalist"
          subline="Angels write personal checks; VCs invest pooled institutional funds."
          accent={IEFE.amber}
          heroClipart="shared_assets/clipart/briefcase.svg"
          secondaryClipart="shared_assets/clipart/bank.svg"
          gifSrc="shared_assets/gifs_extra/react_18.gif"
          brands={[{ label: "Dolma Impact", color: IEFE.amber }, { label: "Team Ventures", color: IEFE.cyan }]}
          
        />
      </Sequence>
      <Sequence from={s2} durationInFrames={sOutro - s2}>
        <SplitArenaStage
          badge="5-MARK EQUITY COMPARISON"
          title="Angel vs. VC"
          leftTitle="ANGEL INVESTOR"
          leftColor={IEFE.emerald}
          leftClipart="shared_assets/clipart/handshake.svg"
          leftPoints={["Own personal cash", "Pre-seed / Seed stage", "5\u201315% equity + mentoring"]}
          rightTitle="VENTURE CAPITAL"
          rightColor={IEFE.cyan}
          rightClipart="shared_assets/clipart/chart_increasing.svg"
          rightPoints={["Pooled institutional fund", "Series A+ proven metrics", "Board seat + 10\u00d7 return"]}
          rightDelaySec={2.5}
          gifSrc="shared_assets/gifs_extra/react_24.gif"
          bottomTip="Angels bet on founders; VCs bet on unit economics!"
          brands={[]}
        />
      </Sequence>
      <Sequence from={sOutro} durationInFrames={total - sOutro}>
        <IefeOutroCard takeaway="Angels = Personal Cash Early on Vision | VCs = Institutional Cash on Metrics" />
      </Sequence>
      <IefeSafeCaptions cues={cues} accent={IEFE.amber} />
      <IefeProgressBar accent={IEFE.amber} />
    </AbsoluteFill>
  );
};
