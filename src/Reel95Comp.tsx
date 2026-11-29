import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { IEFE, IefeGridBg, IefeOutroCard, IefeOwlBug, IefeProgressBar, IefeSafeCaptions, secToFrame } from "./IefeChrome";
import { ClipartMatrixStage, HeroVisualHookStage, MetricBarsStage, PipelineFlowStage, SplitArenaStage } from "./IefeStagePrimitives";
import cues from "../public/reel95/cues_reel95.json";

export const Reel95Comp: React.FC = () => {
  const s1 = 0;
  const s2 = secToFrame(13.05);
  const sOutro = secToFrame(37.163);
  const total = 1230;
  return (
    <AbsoluteFill style={{ backgroundColor: IEFE.obsidian }}>
      <IefeGridBg accent={IEFE.cyan} />
      <IefeOwlBug topicTag="IEFE // IT248 5.4" archetypeTag="CASE: MAKEMYTRIP 1 #95" accent={IEFE.cyan} />
      <Audio src={staticFile("reel95/vo_reel95.mp3")} volume={1.0} />
      <Audio src={staticFile("shared_assets/bgm_iefe.mp3")} volume={0.08} loop />
      <Sequence from={s1} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Pop_High_Short.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={s2} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Ting_Coins.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={s1} durationInFrames={s2 - s1}>
        <HeroVisualHookStage
          badge="CASE STUDY // MAKEMYTRIP ORIGIN (2000)"
          headline="Deep Kalra Replaced Travel Agent Queues With 1 OTA!"
          subline="Started with US-to-India NRI flights, then scaled domestic."
          accent={IEFE.cyan}
          heroClipart="shared_assets/clipart/globe_showing_asia_australia.svg"
          secondaryClipart="shared_assets/clipart/laptop.svg"
          gifSrc="shared_assets/gifs_extra/react_34.gif"
          brands={[{ label: "Airbnb", color: IEFE.red }]}
          
        />
      </Sequence>
      <Sequence from={s2} durationInFrames={sOutro - s2}>
        <ClipartMatrixStage
          badge="OTA AGGREGATION & REVENUE"
          title="Multi-Sided Travel Marketplace"
          accent={IEFE.cyan}
          tiles={[{ src: "shared_assets/clipart/rocket.svg", label: "Flights + Hotels", sub: "Transparent price aggregation", color: IEFE.cyan, delaySec: 0.0 }, { src: "shared_assets/clipart/bus.svg", label: "Buses & Cabs", sub: "End-to-end trip inventory", color: IEFE.amber, delaySec: 5.36 }, { src: "shared_assets/clipart/coin.svg", label: "Commissions", sub: "Airline & hotel fees + ads", color: IEFE.emerald, delaySec: 10.72 }, { src: "shared_assets/clipart/check_mark_button.svg", label: "Unit 3 Link", sub: "Multi-sided platform model", color: IEFE.violet, delaySec: 16.08 }]}
          gifSrc="shared_assets/gifs_extra/react_57.gif"
          footerText="OTA = Online Travel Agency multi-sided platform!"
          brands={[]}
        />
      </Sequence>
      <Sequence from={sOutro} durationInFrames={total - sOutro}>
        <IefeOutroCard takeaway="MakeMyTrip (Deep Kalra, 2000): NRI Flights -> Domestic OTA Marketplace" />
      </Sequence>
      <IefeSafeCaptions cues={cues} accent={IEFE.cyan} />
      <IefeProgressBar accent={IEFE.cyan} />
    </AbsoluteFill>
  );
};
