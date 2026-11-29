import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { IEFE, IefeGridBg, IefeOutroCard, IefeOwlBug, IefeProgressBar, IefeSafeCaptions, secToFrame } from "./IefeChrome";
import { ClipartMatrixStage, HeroVisualHookStage, MetricBarsStage, PipelineFlowStage, SplitArenaStage } from "./IefeStagePrimitives";
import cues from "../public/reel70/cues_reel70.json";

export const Reel70Comp: React.FC = () => {
  const s1 = 0;
  const s2 = secToFrame(18.575);
  const s3 = secToFrame(35.15);
  const sOutro = secToFrame(52.275);
  const total = 1695;
  return (
    <AbsoluteFill style={{ backgroundColor: IEFE.obsidian }}>
      <IefeGridBg accent={IEFE.red} />
      <IefeOwlBug topicTag="IEFE // IT248 4.4" archetypeTag="CASE STUDY: PATHAO #70" accent={IEFE.red} />
      <Audio src={staticFile("reel70/vo_reel70.mp3")} volume={1.0} />
      <Audio src={staticFile("shared_assets/bgm_arena.mp3")} volume={0.08} loop />
      <Sequence from={s1} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/METLMisc_Metal_Slow_Whoosh_Rattle_Pass_By_x4_01_344_Audio_Elemental_Palette_Designed_Vol_1.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={s2} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Deny_Low_Fat_Dark.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={s3} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Accept_Glassy_Snap.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={s1} durationInFrames={s2 - s1}>
        <HeroVisualHookStage
          badge="CASE STUDY // PATHAO & TOOTLE (2019)"
          headline="Traffic Police Impounded Ride-Share Bikes!"
          subline="Disruptive apps collided with Transport Management Act 2049."
          accent={IEFE.red}
          heroClipart="shared_assets/clipart/bus.svg"
          secondaryClipart="shared_assets/clipart/warning.svg"
          gifSrc="shared_assets/gifs_extra/react_05.gif"
          brands={[{ label: "Pathao", color: IEFE.red }, { label: "Uber", color: IEFE.chalk }]}
          trapText="Red private plates carrying paying riders = legal grey zone!"
        />
      </Sequence>
      <Sequence from={s2} durationInFrames={s3 - s2}>
        <ClipartMatrixStage
          badge="3 LEGAL CHALLENGES IN RIDE-SHARING"
          title="Why Old Laws Clashed With Apps"
          accent={IEFE.red}
          tiles={[{ src: "shared_assets/clipart/warning.svg", label: "Plate Grey Zone", sub: "Red private vs Black taxi plates", color: IEFE.red, delaySec: 0.0 }, { src: "shared_assets/clipart/briefcase.svg", label: "Gig Classification", sub: "Contractor vs Labor Act 2074", color: IEFE.amber, delaySec: 3.68 }, { src: "shared_assets/clipart/shield.svg", label: "Rider Insurance", sub: "Passenger safety & accident cover", color: IEFE.cyan, delaySec: 7.37 }, { src: "shared_assets/clipart/handshake.svg", label: "Policy Dialogue", sub: "Province registration & regulation", color: IEFE.emerald, delaySec: 11.05 }]}
          gifSrc="shared_assets/gifs_extra/react_20.gif"
          footerText="Tech outpaces law—engage regulators early!"
          brands={[{ label: "Pathao", color: IEFE.emerald }]}
        />
      </Sequence>
      <Sequence from={s3} durationInFrames={sOutro - s3}>
        <PipelineFlowStage
          badge="10-MARK CASE TAKEAWAY"
          title="How Tech Platforms Survive Policy Shocks"
          accent={IEFE.red}
          steps={[{ label: "Engage Regulators Early", sub: "Co-design provincial ride-sharing rules", clipart: "shared_assets/clipart/handshake.svg", color: IEFE.cyan, delaySec: 0.0 }, { label: "Add Rider Insurance", sub: "Protect commuters & gig partners", clipart: "shared_assets/clipart/shield.svg", color: IEFE.emerald, delaySec: 4.89 }, { label: "Transparent Digital Logs", sub: "Maintain KYC, GPS & tax compliance", clipart: "shared_assets/clipart/laptop.svg", color: IEFE.amber, delaySec: 9.79 }]}
          gifSrc="shared_assets/gifs_extra/react_37.gif"
          brands={[]}
        />
      </Sequence>
      <Sequence from={sOutro} durationInFrames={total - sOutro}>
        <IefeOutroCard takeaway="Pathao/Tootle: Transport Act 2049 Grey Zone + Gig Workers + Insurance" />
      </Sequence>
      <IefeSafeCaptions cues={cues} accent={IEFE.red} />
      <IefeProgressBar accent={IEFE.red} />
    </AbsoluteFill>
  );
};
