import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { IEFE, IefeGridBg, IefeOutroCard, IefeOwlBug, IefeProgressBar, IefeSafeCaptions, secToFrame } from "./IefeChrome";
import { ClipartMatrixStage, HeroVisualHookStage, MetricBarsStage, PipelineFlowStage, SplitArenaStage } from "./IefeStagePrimitives";
import cues from "../public/reel74/cues_reel74.json";

export const Reel74Comp: React.FC = () => {
  const s1 = 0;
  const s2 = secToFrame(28.438);
  const sOutro = secToFrame(51.112);
  const total = 1650;
  return (
    <AbsoluteFill style={{ backgroundColor: IEFE.obsidian }}>
      <IefeGridBg accent={IEFE.emerald} />
      <IefeOwlBug topicTag="IEFE // IT248 5.1" archetypeTag="FUNDING LADDER #74" accent={IEFE.emerald} />
      <Audio src={staticFile("reel74/vo_reel74.mp3")} volume={1.0} />
      <Audio src={staticFile("shared_assets/bgm_iefe.mp3")} volume={0.08} loop />
      <Sequence from={s1} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Ting_Coins.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={s2} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Pop_High_Short.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={sOutro} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Accept_Glassy_Snap.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={s1} durationInFrames={s2 - s1}>
        <HeroVisualHookStage
          badge="EQUITY TRAP // DON'T DILUTE TOO EARLY"
          headline="Giving Away 30% Equity Before 10 Users = Regret!"
          subline="Climb the Funding Ladder without selling your startup cheap."
          accent={IEFE.emerald}
          heroClipart="shared_assets/clipart/money_bag.svg"
          secondaryClipart="shared_assets/clipart/shield.svg"
          gifSrc="shared_assets/gifs_extra/react_02.gif"
          brands={[{ label: "eSewa", color: IEFE.emerald }]}
          trapText="Bootstrap as long as possible to raise at a higher valuation!"
        />
      </Sequence>
      <Sequence from={s2} durationInFrames={sOutro - s2}>
        <PipelineFlowStage
          badge="3 EARLY-STAGE RUNGS"
          title="Non-Dilutive & Early Capital"
          accent={IEFE.emerald}
          steps={[{ label: "Bootstrapping", sub: "Personal savings & early customer revenue (100% equity)", clipart: "shared_assets/clipart/coin.svg", color: IEFE.emerald, delaySec: 0.0 }, { label: "Friends, Family & Fools", sub: "Small informal checks to build MVP", clipart: "shared_assets/clipart/handshake.svg", color: IEFE.amber, delaySec: 6.48 }, { label: "Grants & Incubators", sub: "Idea Studio & Govt seed grants (zero equity)", clipart: "shared_assets/clipart/trophy.svg", color: IEFE.cyan, delaySec: 12.96 }]}
          gifSrc="shared_assets/gifs_extra/react_14.gif"
          brands={[{ label: "Khalti", color: IEFE.violet }]}
        />
      </Sequence>
      <Sequence from={sOutro} durationInFrames={total - sOutro}>
        <IefeOutroCard takeaway="Bootstrap First (100% Equity) -> FFF -> Incubator Grants" />
      </Sequence>
      <IefeSafeCaptions cues={cues} accent={IEFE.emerald} />
      <IefeProgressBar accent={IEFE.emerald} />
    </AbsoluteFill>
  );
};
