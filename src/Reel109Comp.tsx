import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { IEFE, IefeGridBg, IefeOutroCard, IefeOwlBug, IefeProgressBar, IefeSafeCaptions, secToFrame } from "./IefeChrome";
import { HeroVisualHookStage, PipelineFlowStage, SplitArenaStage } from "./IefeStagePrimitives";
import cues from "../public/reel109/cues_reel109.json";

export const Reel109Comp: React.FC = () => {
  const s1 = 0;
  const s2 = secToFrame(9.238);
  const s3 = secToFrame(30.45);
  const sOutro = secToFrame(40.312);
  const total = 1335;

  return (
    <AbsoluteFill style={{ backgroundColor: IEFE.obsidian }}>
      <IefeGridBg accent={IEFE.emerald} />
      <IefeOwlBug topicTag="IEFE // IT248 6.3" archetypeTag="GREEN IT PILLARS #109" accent={IEFE.emerald} />
      <Audio src={staticFile("reel109/vo_reel109.mp3")} volume={1.0} />
      <Audio src={staticFile("shared_assets/bgm_arena.mp3")} volume={0.075} loop />

      <Sequence from={s1} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/WATRMisc_Water_Liquid_Impact_Bubble_Sci_Fi_Hit_04_344_Audio_Elemental_Palette_Designed_Vol_1.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={s2} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Sci-Fi_Ping_Down.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={s3} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Accept_Glassy_Snap.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={sOutro} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Ting_Coins.wav")} volume={0.4} />
      </Sequence>

      <Sequence from={s1} durationInFrames={s2 - s1}>
        <HeroVisualHookStage
          badge="GREEN IT & SUSTAINABILITY // TOPIC 6.3"
          headline="Software Has a Real Carbon Footprint!"
          subline="One bloated AI server cluster burns as much power as a neighborhood."
          accent={IEFE.emerald}
          heroClipart="shared_assets/clipart/gear.svg"
          secondaryClipart="shared_assets/clipart/warning.svg"
          gifSrc="shared_assets/gifs_extra/react_20.gif"
          brands={[
            { label: "AWS", color: IEFE.amber },
            { label: "Azure", color: IEFE.cyan },
          ]}
          trapText="Myth Busted: Cloud != Zero Emissions!"
          trapDelaySec={4.1}
        />
      </Sequence>

      <Sequence from={s2} durationInFrames={s3 - s2}>
        <PipelineFlowStage
          badge="PILLARS 1 & 2 // COMPUTE & HARDWARE"
          title="Green IT + Responsible E-Waste"
          accent={IEFE.emerald}
          steps={[
            {
              label: "1. Green IT Cloud",
              sub: "Auto-scale servers down at night & optimize DB queries",
              clipart: "shared_assets/clipart/laptop.svg",
              color: IEFE.emerald,
              delaySec: 0.0,
            },
            {
              label: "Renewable Cloud Regions",
              sub: "Deploy workloads to low-carbon data centers",
              clipart: "shared_assets/clipart/globe_showing_asia_australia.svg",
              color: IEFE.cyan,
              delaySec: 5.5,
            },
            {
              label: "2. Responsible E-Waste",
              sub: "Refurbish or recycle dead laptops & toxic batteries",
              clipart: "shared_assets/clipart/package.svg",
              color: IEFE.amber,
              delaySec: 13.15,
            },
          ]}
          gifSrc="shared_assets/gifs_extra/react_03.gif"
          brands={[
            { label: "Google", color: IEFE.emerald },
            { label: "Vercel", color: IEFE.cyan },
          ]}
        />
      </Sequence>

      <Sequence from={s3} durationInFrames={sOutro - s3}>
        <SplitArenaStage
          badge="PILLAR 3 // ESG SUPPLY CHAIN"
          title="Paperless + Clean Delivery"
          leftTitle="PAPERLESS ETA 2063"
          leftColor={IEFE.cyan}
          leftClipart="shared_assets/clipart/mobile_phone.svg"
          leftPoints={["Digital e-billing", "Zero paper invoices", "ETA 2063 compliant"]}
          rightTitle="ECO DELIVERY FLEET"
          rightColor={IEFE.emerald}
          rightClipart="shared_assets/clipart/bus.svg"
          rightPoints={["Electric scooters", "Lower urban emissions", "Green brand trust"]}
          rightDelaySec={2.2}
          gifSrc="shared_assets/gifs_extra/react_56.gif"
          bottomTip="3 Pillars: Green IT + E-Waste Recycling + ESG Supply Chain!"
          brands={[
            { label: "Pathao", color: IEFE.red },
            { label: "Foodmandu", color: IEFE.amber },
          ]}
        />
      </Sequence>

      <Sequence from={sOutro} durationInFrames={total - sOutro}>
        <IefeOutroCard
          takeaway="IT Sustainability: Green IT Auto-Scaling + E-Waste + ESG Supply Chain"
          topicTag="IEFE // IT248 UNIT 6.3"
        />
      </Sequence>

      <IefeSafeCaptions cues={cues} accent={IEFE.emerald} />
      <IefeProgressBar accent={IEFE.emerald} />
    </AbsoluteFill>
  );
};
