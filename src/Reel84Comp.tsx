import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { IEFE, IefeGridBg, IefeOutroCard, IefeOwlBug, IefeProgressBar, IefeSafeCaptions, secToFrame } from "./IefeChrome";
import { ClipartMatrixStage, HeroVisualHookStage, MetricBarsStage, PipelineFlowStage, SplitArenaStage } from "./IefeStagePrimitives";
import cues from "../public/reel84/cues_reel84.json";

export const Reel84Comp: React.FC = () => {
  const s1 = 0;
  const s2 = secToFrame(8.688);
  const sOutro = secToFrame(48.812);
  const total = 1590;
  return (
    <AbsoluteFill style={{ backgroundColor: IEFE.obsidian }}>
      <IefeGridBg accent={IEFE.cyan} />
      <IefeOwlBug topicTag="IEFE // IT248 5.3" archetypeTag="4PS & 7PS MIX #84" accent={IEFE.cyan} />
      <Audio src={staticFile("reel84/vo_reel84.mp3")} volume={1.0} />
      <Audio src={staticFile("shared_assets/bgm_synth.mp3")} volume={0.08} loop />
      <Sequence from={s1} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Cartoon_Pops_Random_Sequence_Reverb.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={s2} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Accept_Glassy_Snap.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={sOutro} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Ting_Coins.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={s1} durationInFrames={s2 - s1}>
        <HeroVisualHookStage
          badge="MARKETING MIX // DIGITAL SERVICES"
          headline="From 4Ps to 7Ps for Nepali IT Platforms!"
          subline="Digital services add People, Process & Physical Evidence."
          accent={IEFE.cyan}
          heroClipart="shared_assets/clipart/package.svg"
          secondaryClipart="shared_assets/clipart/mobile_phone.svg"
          gifSrc="shared_assets/gifs_extra/react_19.gif"
          brands={[{ label: "eSewa", color: IEFE.emerald }, { label: "Daraz", color: IEFE.amber }]}
          
        />
      </Sequence>
      <Sequence from={s2} durationInFrames={sOutro - s2}>
        <ClipartMatrixStage
          badge="ALL 7PS OF SERVICE MARKETING"
          title="4 Core Ps + 3 Digital Service Ps"
          accent={IEFE.cyan}
          tiles={[{ src: "shared_assets/clipart/laptop.svg", label: "Product & Price", sub: "UX + Freemium/Sub tiers", color: IEFE.amber, delaySec: 0.0 }, { src: "shared_assets/clipart/globe_showing_asia_australia.svg", label: "Place & Promo", sub: "App Store, Web, SEO & Ads", color: IEFE.cyan, delaySec: 6.17 }, { src: "shared_assets/clipart/handshake.svg", label: "People", sub: "Onboarding & support team", color: IEFE.emerald, delaySec: 12.35 }, { src: "shared_assets/clipart/gear.svg", label: "Process", sub: "10-sec QR checkout flow", color: IEFE.violet, delaySec: 18.52 }, { src: "shared_assets/clipart/shield.svg", label: "Physical Evidence", sub: "Clean UI, SSL & reviews", color: IEFE.red, delaySec: 24.69 }, { src: "shared_assets/clipart/check_mark_button.svg", label: "Exam Rule", sub: "Cite all 7Ps for IT cases!", color: IEFE.amber, delaySec: 30.86 }]}
          gifSrc="shared_assets/gifs_extra/react_46.gif"
          footerText="Always expand 4Ps → 7Ps for eSewa/Daraz!"
          brands={[]}
        />
      </Sequence>
      <Sequence from={sOutro} durationInFrames={total - sOutro}>
        <IefeOutroCard takeaway="4Ps (Product, Price, Place, Promotion) + 3 Service Ps (People, Process, Physical Evidence)" />
      </Sequence>
      <IefeSafeCaptions cues={cues} accent={IEFE.cyan} />
      <IefeProgressBar accent={IEFE.cyan} />
    </AbsoluteFill>
  );
};
