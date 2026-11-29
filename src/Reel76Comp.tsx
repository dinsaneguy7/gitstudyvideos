import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { IEFE, IefeGridBg, IefeOutroCard, IefeOwlBug, IefeProgressBar, IefeSafeCaptions, secToFrame } from "./IefeChrome";
import { ClipartMatrixStage, HeroVisualHookStage, MetricBarsStage, PipelineFlowStage, SplitArenaStage } from "./IefeStagePrimitives";
import cues from "../public/reel76/cues_reel76.json";

export const Reel76Comp: React.FC = () => {
  const s1 = 0;
  const s2 = secToFrame(9.475);
  const sOutro = secToFrame(46.688);
  const total = 1530;
  return (
    <AbsoluteFill style={{ backgroundColor: IEFE.obsidian }}>
      <IefeGridBg accent={IEFE.red} />
      <IefeOwlBug topicTag="IEFE // IT248 5.1" archetypeTag="DEBT VS EQUITY #76" accent={IEFE.red} />
      <Audio src={staticFile("reel76/vo_reel76.mp3")} volume={1.0} />
      <Audio src={staticFile("shared_assets/bgm_tactical.mp3")} volume={0.08} loop />
      <Sequence from={s1} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Deny_Low_Fat_Dark.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={s2} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Ting_Coins.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={sOutro} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Accept_Glassy_Snap.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={s1} durationInFrames={s2 - s1}>
        <HeroVisualHookStage
          badge="NEPAL BANK COLLATERAL CLASH"
          headline="Bank's #1 Question: 'Where Is Your Land Title?'"
          subline="Debt requires fixed collateral & monthly interest even if you fail."
          accent={IEFE.red}
          heroClipart="shared_assets/clipart/bank.svg"
          secondaryClipart="shared_assets/clipart/warning.svg"
          gifSrc="shared_assets/gifs_extra/react_05.gif"
          brands={[]}
          trapText="Never recommend collateral bank loans for zero-asset SaaS!"
        />
      </Sequence>
      <Sequence from={s2} durationInFrames={sOutro - s2}>
        <SplitArenaStage
          badge="DEBT VS. EQUITY FINANCING"
          title="Pick the Right Capital"
          leftTitle="BANK DEBT LOAN"
          leftColor={IEFE.red}
          leftClipart="shared_assets/clipart/locked.svg"
          leftPoints={["100% ownership kept", "Fixed monthly interest", "Hard land/building collateral"]}
          rightTitle="EQUITY / SUBSIDIZED"
          rightColor={IEFE.emerald}
          rightClipart="shared_assets/clipart/rocket.svg"
          rightPoints={["No collateral needed", "Startup Enterprise Loan", "Convertible notes / Angels"]}
          rightDelaySec={2.5}
          gifSrc="shared_assets/gifs_extra/react_30.gif"
          bottomTip="Convertible notes delay valuation until Series A!"
          brands={[]}
        />
      </Sequence>
      <Sequence from={sOutro} durationInFrames={total - sOutro}>
        <IefeOutroCard takeaway="Banks Demand Land Collateral; Early Software Startups Use Equity/Subsidized Credit" />
      </Sequence>
      <IefeSafeCaptions cues={cues} accent={IEFE.red} />
      <IefeProgressBar accent={IEFE.red} />
    </AbsoluteFill>
  );
};
